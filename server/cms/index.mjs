import { createServer } from 'node:http'
import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Pool } from 'pg'
import {
  createToken,
  decodeImage,
  digest,
  hashPassword,
  publicContent,
  validateContent,
  verifyPassword,
} from './security.mjs'

const port = Number(process.env.CMS_PORT ?? 4310)
const mediaDir = process.env.CMS_MEDIA_DIR ?? '/var/lib/timire-cms/media'
const pool = new Pool({ connectionString: process.env.CMS_DATABASE_URL, max: 8 })
const loginAttempts = new Map()
const MAX_BODY_BYTES = 11 * 1024 * 1024
const SESSION_TTL_HOURS = 12

if (!process.env.CMS_DATABASE_URL) throw new Error('CMS_DATABASE_URL must be configured.')

function send(response, status, value, headers = {}) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    ...headers,
  })
  response.end(JSON.stringify(value))
}

async function readJson(request) {
  const chunks = []
  let bytes = 0
  for await (const chunk of request) {
    bytes += chunk.length
    if (bytes > MAX_BODY_BYTES) throw Object.assign(new Error('Request body is too large.'), { status: 413 })
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw Object.assign(new Error('Request body must be valid JSON.'), { status: 400 })
  }
}

function cookieValue(request, name) {
  const part = request.headers.cookie?.split(';').map((item) => item.trim()).find((item) => item.startsWith(`${name}=`))
  return part ? decodeURIComponent(part.slice(name.length + 1)) : ''
}

function requireSameOrigin(request) {
  const origin = request.headers.origin
  if (!origin || new URL(origin).host !== request.headers.host) {
    throw Object.assign(new Error('Request origin could not be verified.'), { status: 403 })
  }
  if (request.headers['x-requested-with'] !== 'Timire-CMS') {
    throw Object.assign(new Error('Required request header is missing.'), { status: 403 })
  }
}

async function ownerExists() {
  const { rows } = await pool.query('SELECT 1 FROM timire_cms_owner WHERE id = 1')
  return rows.length > 0
}

async function requireSession(request) {
  const token = cookieValue(request, 'timire_admin')
  if (!token) throw Object.assign(new Error('Owner sign-in is required.'), { status: 401 })
  const { rows } = await pool.query(
    'SELECT token_hash FROM timire_cms_sessions WHERE token_hash = $1 AND expires_at > now()',
    [digest(token)],
  )
  if (!rows.length) throw Object.assign(new Error('Owner session expired. Sign in again.'), { status: 401 })
}

function cookie(token, maxAge) {
  return `timire_admin=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`
}

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS timire_cms_owner (
      id integer PRIMARY KEY CHECK (id = 1),
      username text NOT NULL UNIQUE,
      password_salt text NOT NULL,
      password_hash text NOT NULL,
      created_at timestamptz NOT NULL DEFAULT now()
    );
    CREATE TABLE IF NOT EXISTS timire_cms_setup_tokens (
      token_hash text PRIMARY KEY,
      expires_at timestamptz NOT NULL
    );
    CREATE TABLE IF NOT EXISTS timire_cms_sessions (
      token_hash text PRIMARY KEY,
      expires_at timestamptz NOT NULL
    );
    CREATE TABLE IF NOT EXISTS timire_cms_content (
      id integer PRIMARY KEY CHECK (id = 1),
      draft jsonb NOT NULL,
      published jsonb NOT NULL,
      updated_at timestamptz NOT NULL DEFAULT now(),
      published_at timestamptz NOT NULL DEFAULT now()
    );
  `)
  await mkdir(mediaDir, { recursive: true, mode: 0o750 })
}

async function handle(request, response) {
  const url = new URL(request.url, 'http://localhost')
  const method = request.method ?? 'GET'

  if (method === 'GET' && url.pathname === '/api/cms/public-content') {
    const { rows } = await pool.query('SELECT published FROM timire_cms_content WHERE id = 1')
    if (!rows.length) return send(response, 503, { error: 'The portfolio content has not been initialized.' })
    return send(response, 200, publicContent(rows[0].published), { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' })
  }

  if (method === 'GET' && url.pathname === '/api/admin/setup-status') {
    return send(response, 200, { setupRequired: !(await ownerExists()) })
  }

  if (method === 'GET' && url.pathname === '/api/admin/session') {
    try {
      await requireSession(request)
      return send(response, 200, { authenticated: true })
    } catch (error) {
      if (error.status === 401) return send(response, 200, { authenticated: false })
      throw error
    }
  }

  if (method === 'POST' && url.pathname === '/api/admin/setup') {
    requireSameOrigin(request)
    const body = await readJson(request)
    const contentError = validateContent(body.seed)
    if (contentError) return send(response, 400, { error: contentError })
    if (typeof body.username !== 'string' || !/^[a-zA-Z0-9._-]{3,48}$/.test(body.username)) {
      return send(response, 400, { error: 'Username must be 3–48 letters, numbers, dots, underscores or hyphens.' })
    }
    if (typeof body.password !== 'string' || body.password.length < 14 || body.password.length > 256) {
      return send(response, 400, { error: 'Password must be between 14 and 256 characters.' })
    }
    if (typeof body.token !== 'string') return send(response, 400, { error: 'Setup token is required.' })
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      await client.query('LOCK TABLE timire_cms_owner IN EXCLUSIVE MODE')
      const owner = await client.query('SELECT 1 FROM timire_cms_owner WHERE id = 1')
      const token = await client.query(
        'SELECT token_hash FROM timire_cms_setup_tokens WHERE token_hash = $1 AND expires_at > now() FOR UPDATE',
        [digest(body.token)],
      )
      if (owner.rows.length) {
        await client.query('ROLLBACK')
        return send(response, 409, { error: 'Owner setup has already been completed.' })
      }
      if (!token.rows.length) {
        await client.query('ROLLBACK')
        return send(response, 403, { error: 'Setup token is invalid, expired or already used.' })
      }
      const credentials = await hashPassword(body.password)
      await client.query(
        'INSERT INTO timire_cms_owner (id, username, password_salt, password_hash) VALUES (1, $1, $2, $3)',
        [body.username, credentials.salt, credentials.hash],
      )
      await client.query(
        'INSERT INTO timire_cms_content (id, draft, published) VALUES (1, $1::jsonb, $1::jsonb)',
        [JSON.stringify(body.seed)],
      )
      await client.query('DELETE FROM timire_cms_setup_tokens WHERE token_hash = $1', [digest(body.token)])
      await client.query('COMMIT')
      const sessionToken = createToken()
      await pool.query(
        "INSERT INTO timire_cms_sessions (token_hash, expires_at) VALUES ($1, now() + interval '12 hours')",
        [digest(sessionToken)],
      )
      return send(response, 201, { created: true }, { 'Set-Cookie': cookie(sessionToken, SESSION_TTL_HOURS * 3600) })
    } catch (error) {
      await client.query('ROLLBACK')
      if (error.code === '23505') return send(response, 409, { error: 'That owner username is already in use.' })
      throw error
    } finally {
      client.release()
    }
  }

  if (method === 'POST' && url.pathname === '/api/admin/login') {
    requireSameOrigin(request)
    const ip = request.socket.remoteAddress ?? 'unknown'
    const attempt = loginAttempts.get(ip) ?? { count: 0, reset: Date.now() + 15 * 60 * 1000 }
    if (attempt.reset < Date.now()) {
      attempt.count = 0
      attempt.reset = Date.now() + 15 * 60 * 1000
    }
    if (attempt.count >= 8) return send(response, 429, { error: 'Too many sign-in attempts. Try again in 15 minutes.' })
    const body = await readJson(request)
    const { rows } = await pool.query(
      'SELECT username, password_salt, password_hash FROM timire_cms_owner WHERE id = 1',
    )
    const owner = rows[0]
    const valid = owner && typeof body.username === 'string' &&
      owner.username === body.username &&
      typeof body.password === 'string' &&
      await verifyPassword(body.password, owner.password_salt, owner.password_hash)
    if (!valid) {
      attempt.count += 1
      loginAttempts.set(ip, attempt)
      return send(response, 401, { error: 'Username or password is incorrect.' })
    }
    loginAttempts.delete(ip)
    const token = createToken()
    await pool.query(
      "INSERT INTO timire_cms_sessions (token_hash, expires_at) VALUES ($1, now() + interval '12 hours')",
      [digest(token)],
    )
    return send(response, 200, { authenticated: true }, { 'Set-Cookie': cookie(token, SESSION_TTL_HOURS * 3600) })
  }

  if (url.pathname.startsWith('/api/admin/')) {
    if (method !== 'GET') requireSameOrigin(request)
    await requireSession(request)

    if (method === 'POST' && url.pathname === '/api/admin/logout') {
      const token = cookieValue(request, 'timire_admin')
      await pool.query('DELETE FROM timire_cms_sessions WHERE token_hash = $1', [digest(token)])
      return send(response, 200, { signedOut: true }, { 'Set-Cookie': cookie('', 0) })
    }

    if (method === 'GET' && url.pathname === '/api/admin/content') {
      const { rows } = await pool.query('SELECT draft, published, updated_at, published_at FROM timire_cms_content WHERE id = 1')
      if (!rows.length) return send(response, 503, { error: 'Portfolio content has not been initialized.' })
      return send(response, 200, rows[0])
    }

    if (method === 'PUT' && url.pathname === '/api/admin/content') {
      const body = await readJson(request)
      const contentError = validateContent(body.content)
      if (contentError) return send(response, 400, { error: contentError })
      const { rowCount } = await pool.query(
        'UPDATE timire_cms_content SET draft = $1::jsonb, updated_at = now() WHERE id = 1',
        [JSON.stringify(body.content)],
      )
      if (!rowCount) return send(response, 503, { error: 'Portfolio content has not been initialized.' })
      return send(response, 200, { saved: true })
    }

    if (method === 'POST' && url.pathname === '/api/admin/publish') {
      const { rowCount } = await pool.query(
        'UPDATE timire_cms_content SET published = draft, published_at = now() WHERE id = 1',
      )
      if (!rowCount) return send(response, 503, { error: 'Portfolio content has not been initialized.' })
      return send(response, 200, { published: true })
    }

    if (method === 'POST' && url.pathname === '/api/admin/media') {
      const body = await readJson(request)
      let image
      try {
        image = decodeImage(body.type, body.data)
      } catch (error) {
        return send(response, 400, { error: error.message })
      }
      const file = `${randomUUID()}.${image.extension}`
      await writeFile(path.join(mediaDir, file), image.buffer, { flag: 'wx', mode: 0o640 })
      return send(response, 201, { url: `/cms-media/${file}` })
    }
  }

  return send(response, 404, { error: 'Not found.' })
}

await initializeDatabase()
const server = createServer((request, response) => {
  void handle(request, response).catch((error) => {
    console.error('CMS request failed:', error)
    if (!response.headersSent) send(response, error.status ?? 500, { error: error.status ? error.message : 'The CMS request failed.' })
    else response.destroy()
  })
})

server.requestTimeout = 30_000
server.headersTimeout = 35_000
server.listen(port, '127.0.0.1', () => console.log(`Timire CMS listening on 127.0.0.1:${port}`))

async function shutdown() {
  server.close()
  await pool.end()
}

process.once('SIGTERM', () => void shutdown())
process.once('SIGINT', () => void shutdown())

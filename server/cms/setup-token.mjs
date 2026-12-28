import { randomBytes } from 'node:crypto'
import { Pool } from 'pg'
import { digest } from './security.mjs'

if (!process.env.CMS_DATABASE_URL) throw new Error('CMS_DATABASE_URL must be configured.')

const pool = new Pool({ connectionString: process.env.CMS_DATABASE_URL, max: 1 })
try {
  const { rows } = await pool.query('SELECT 1 FROM timire_cms_owner WHERE id = 1')
  if (rows.length) throw new Error('The owner account already exists; setup tokens cannot be created.')
  const token = randomBytes(32).toString('base64url')
  await pool.query('DELETE FROM timire_cms_setup_tokens WHERE expires_at <= now()')
  await pool.query(
    "INSERT INTO timire_cms_setup_tokens (token_hash, expires_at) VALUES ($1, now() + interval '30 minutes')",
    [digest(token)],
  )
  console.log(`One-time owner setup token (expires in 30 minutes):\n${token}`)
} finally {
  await pool.end()
}

import test from 'node:test'
import assert from 'node:assert/strict'
import { decodeImage, hashPassword, publicContent, validateContent, verifyPassword } from './security.mjs'

const content = {
  profile: {
    name: 'Tawanda Timire',
    givenName: 'Tawanda',
    familyName: 'Timire',
    location: 'Harare',
    primaryStack: '.NET',
    voiceLine: 'A report.',
    roles: [],
    alsoDoes: [],
    interests: [],
    companySites: [],
    contact: {},
  },
  experience: [],
  education: [],
  mechanisms: [],
  projects: [{
    slug: 'public-project',
    item: 1,
    name: 'Public project',
    summary: 'A published project.',
    kind: 'engineering',
    status: 'built',
    statusEvidence: 'stated',
    accent: 'ink',
    mechanisms: [],
    stack: [],
    links: [],
    plates: [{ nature: 'awaiting', caption: 'Private note' }],
    related: [],
    role: {},
    problem: {},
    constraints: {},
    architecture: {},
    decisions: {},
    challenges: {},
    results: {},
  }, {
    slug: 'hidden-project',
    hidden: true,
    item: 2,
    name: 'Hidden project',
    summary: 'Held back.',
    kind: 'engineering',
    status: 'built',
    statusEvidence: 'stated',
    accent: 'ink',
    mechanisms: [],
    stack: [],
    links: [],
    plates: [],
    related: [],
    role: {},
    problem: {},
    constraints: {},
    architecture: {},
    decisions: {},
    challenges: {},
    results: {},
  }],
  articles: [],
}

test('password hashes verify without storing plaintext', async () => {
  const result = await hashPassword('a long test-only password')
  assert.notEqual(result.hash, 'a long test-only password')
  assert.equal(await verifyPassword('a long test-only password', result.salt, result.hash), true)
  assert.equal(await verifyPassword('another password', result.salt, result.hash), false)
})

test('published output omits hidden projects and awaiting material', () => {
  const published = publicContent(content)
  assert.deepEqual(published.projects.map((project) => project.slug), ['public-project'])
  assert.equal('hidden' in published.projects[0], false)
  assert.deepEqual(published.projects[0].plates, [])
})

test('content validation rejects duplicate slugs and unsafe links', () => {
  assert.equal(validateContent(content), null)
  const duplicate = structuredClone(content)
  duplicate.projects.push({ ...duplicate.projects[0] })
  assert.match(validateContent(duplicate), /duplicated/)
  const unsafe = structuredClone(content)
  unsafe.projects[0].links.push({ label: 'bad', href: 'javascript:alert(1)' })
  assert.match(validateContent(unsafe), /invalid link/)
  const undescribed = structuredClone(content)
  undescribed.projects[0].plates = [{ nature: 'screenshot', caption: 'No description' }]
  assert.match(validateContent(undescribed), /invalid image plate/)
})

test('image upload checks file signatures and size', () => {
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j6QAAAABJRU5ErkJggg=='
  assert.equal(decodeImage('image/png', png).extension, 'png')
  assert.throws(() => decodeImage('image/jpeg', png), /does not match/)
  assert.throws(() => decodeImage('image/svg+xml', png), /JPEG, PNG or WebP/)
  const large = Buffer.concat([Buffer.from(png, 'base64'), Buffer.alloc(4 * 1024 * 1024)])
  assert.equal(decodeImage('image/png', large.toString('base64')).buffer.length, large.length)
  assert.throws(() => decodeImage('image/png', 'abc!'), /valid JPEG/)
  assert.throws(() => decodeImage('image/png', Buffer.alloc(5 * 1024 * 1024 + 1).toString('base64')), /5 MB/)
})

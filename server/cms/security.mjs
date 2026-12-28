import { createHash, randomBytes, scrypt as callbackScrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'

const scrypt = promisify(callbackScrypt)
const PASSWORD_BYTES = 64

export function digest(value) {
  return createHash('sha256').update(value).digest('hex')
}

export function createToken() {
  return randomBytes(32).toString('base64url')
}

export async function hashPassword(password) {
  const salt = randomBytes(16)
  const derived = await scrypt(password, salt, PASSWORD_BYTES, { N: 16384, r: 8, p: 1 })
  return { salt: salt.toString('hex'), hash: Buffer.from(derived).toString('hex') }
}

export async function verifyPassword(password, salt, expectedHash) {
  const derived = Buffer.from(await scrypt(password, Buffer.from(salt, 'hex'), PASSWORD_BYTES, { N: 16384, r: 8, p: 1 }))
  const expected = Buffer.from(expectedHash, 'hex')
  return expected.length === derived.length && timingSafeEqual(expected, derived)
}

export function validateContent(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return 'Content must be an object.'
  const sections = ['profile', 'experience', 'education', 'mechanisms', 'projects', 'articles']
  for (const section of sections) {
    const item = value[section]
    if (section === 'profile') {
      if (!item || typeof item !== 'object' || Array.isArray(item)) return 'Profile must be an object.'
    } else if (!Array.isArray(item)) {
      return `${section} must be a list.`
    }
  }
  if (Buffer.byteLength(JSON.stringify(value), 'utf8') > 10 * 1024 * 1024) {
    return 'Content exceeds the 10 MB limit.'
  }
  const isRecord = (item) => item && typeof item === 'object' && !Array.isArray(item)
  const hasText = (item, key) => typeof item[key] === 'string'
  const validList = (list, fields) => list.every((item) => isRecord(item) && fields.every((key) => hasText(item, key)))
  const profile = value.profile
  if (!['name', 'givenName', 'familyName', 'location', 'primaryStack', 'voiceLine'].every((key) => hasText(profile, key))) {
    return 'Profile is missing required text fields.'
  }
  const isTextList = (list) => Array.isArray(list) && list.every((item) => typeof item === 'string')
  if (!isTextList(profile.roles) || !isTextList(profile.alsoDoes) || !isTextList(profile.interests) ||
      !validList(profile.companySites, ['label', 'href', 'note']) || !isRecord(profile.contact)) {
    return 'Profile lists and contact details have an invalid shape.'
  }
  if (!validList(value.experience, ['org', 'role', 'notes']) ||
      !validList(value.education, ['institution', 'award', 'period', 'note']) ||
      !validList(value.mechanisms, ['id', 'label', 'shortLabel', 'partName', 'summary'])) {
    return 'Work history, education or site index contains an incomplete entry.'
  }
  const projectSlugs = new Set()
  const projectKinds = new Set(['commercial', 'engineering', 'research', 'qa', 'game', 'education'])
  const projectStatuses = new Set(['operating', 'live', 'built', 'in-development', 'prototype', 'completed', 'unconfirmed'])
  const evidenceKinds = new Set(['verified', 'inspected', 'stated', 'pending'])
  const accents = new Set(['ink', 'cobalt', 'chartreuse', 'signal'])
  const linkKinds = new Set(['product', 'repository', 'documentation', 'company', 'other'])
  const plateKinds = new Set(['screenshot', 'photograph', 'illustration', 'diagram', 'awaiting'])
  for (const project of value.projects) {
    if (!isRecord(project) || !hasText(project, 'slug') || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug) ||
        !hasText(project, 'name') || !hasText(project, 'summary') || !Number.isInteger(project.item) ||
        !projectKinds.has(project.kind) || !projectStatuses.has(project.status) || !evidenceKinds.has(project.statusEvidence) ||
        !accents.has(project.accent) || !isTextList(project.mechanisms) ||
        !validList(project.stack, ['name', 'evidence']) ||
        !project.stack.every((entry) => evidenceKinds.has(entry.evidence)) || !Array.isArray(project.links) ||
        !Array.isArray(project.plates) || !Array.isArray(project.related) ||
        !['role', 'problem', 'constraints', 'architecture', 'decisions', 'challenges', 'results'].every((key) => isRecord(project[key]))) {
      return 'Projects must include a unique slug, summary, lists and all case-file sections.'
    }
    if (projectSlugs.has(project.slug)) return `Project slug "${project.slug}" is duplicated.`
    projectSlugs.add(project.slug)
    if (!project.links.every((link) => isRecord(link) && hasText(link, 'label') && safeHref(link.href) && linkKinds.has(link.kind))) {
      return `Project "${project.slug}" has an invalid link.`
    }
    if (!project.plates.every((plate) => isRecord(plate) &&
        // Reserved frames are never published, so they need no description yet.
        (plate.nature === 'awaiting' || hasText(plate, 'alt')) && hasText(plate, 'caption') &&
        plateKinds.has(plate.nature) && (plate.src === undefined || safeHref(plate.src)))) {
      return `Project "${project.slug}" has an invalid image plate.`
    }
  }
  const articleSlugs = new Set()
  for (const article of value.articles) {
    if (!isRecord(article) || !hasText(article, 'slug') || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) ||
        !hasText(article, 'title') || !hasText(article, 'summary') || !hasText(article, 'body') ||
        !isTextList(article.related) || !['essay', 'technical', 'research-summary', 'site-note'].includes(article.kind)) {
      return 'Articles must include a unique slug, title, summary, body and related-project list.'
    }
    if (articleSlugs.has(article.slug)) return `Article slug "${article.slug}" is duplicated.`
    articleSlugs.add(article.slug)
    if (article.external && !safeHref(article.external)) return `Article "${article.slug}" has an invalid external link.`
  }
  return null
}

function safeHref(value) {
  if (typeof value !== 'string') return false
  if (value.startsWith('/') && !value.startsWith('//')) return true
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol)
  } catch {
    return false
  }
}

export function publicContent(content) {
  function clean(value) {
    if (Array.isArray(value)) {
      return value
        .filter((item) => !(item && typeof item === 'object' && (item.hidden === true || item.nature === 'awaiting')))
        .map(clean)
    }
    if (!value || typeof value !== 'object') return value
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => key !== 'hidden' && key !== 'awaiting')
        .map(([key, item]) => [key, clean(item)]),
    )
  }
  return clean(content)
}

const signatures = {
  'image/jpeg': { ext: 'jpg', check: (b) => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': { ext: 'png', check: (b) => b.length > 8 && b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) },
  'image/webp': { ext: 'webp', check: (b) => b.length > 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP' },
}

export function decodeImage(type, encoded) {
  const spec = signatures[type]
  if (!spec || typeof encoded !== 'string') {
    throw new Error('Choose a valid JPEG, PNG or WebP image.')
  }
  if (encoded.length > 4 * Math.ceil((5 * 1024 * 1024) / 3)) throw new Error('Images must be no larger than 5 MB.')
  // A grouped pattern overflows the stack on multi-megabyte images, so check length and characters apart.
  if (encoded.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded)) {
    throw new Error('Choose a valid JPEG, PNG or WebP image.')
  }
  const buffer = Buffer.from(encoded, 'base64')
  if (buffer.length === 0 || buffer.length > 5 * 1024 * 1024) throw new Error('Images must be no larger than 5 MB.')
  if (!spec.check(buffer)) throw new Error('The image content does not match its declared file type.')
  return { buffer, extension: spec.ext }
}

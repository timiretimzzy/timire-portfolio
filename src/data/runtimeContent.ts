import { replaceArticleContent } from './articles'
import { replaceProfileContent, type EducationRecord, type ExperienceRecord, type ProfileData } from './profile'
import { replaceProjectContent } from './projects'
import type { Article, Mechanism, Project } from './types'

interface PublicContent {
  profile: ProfileData
  experience: ExperienceRecord[]
  education: EducationRecord[]
  mechanisms: Mechanism[]
  projects: Project[]
  articles: Article[]
}

function isPublicContent(value: unknown): value is PublicContent {
  if (!value || typeof value !== 'object') return false
  const content = value as Record<string, unknown>
  return (
    !!content.profile &&
    typeof content.profile === 'object' &&
    Array.isArray(content.experience) &&
    Array.isArray(content.education) &&
    Array.isArray(content.mechanisms) &&
    Array.isArray(content.projects) &&
    Array.isArray(content.articles)
  )
}

export async function loadPublishedContent() {
  const response = await fetch('/api/cms/public-content', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Content service returned ${response.status}`)
  const value: unknown = await response.json()
  if (!isPublicContent(value)) throw new Error('Content service returned an invalid portfolio document')
  const content = value
  replaceProfileContent({
    profile: content.profile,
    experience: content.experience,
    education: content.education,
    mechanisms: content.mechanisms,
  })
  replaceProjectContent(content.projects)
  replaceArticleContent(content.articles)
}

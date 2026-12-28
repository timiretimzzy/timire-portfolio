import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { articles } from '../../data/articles'
import { education, experience, mechanisms, profile } from '../../data/profile'
import { projects } from '../../data/projects'
import styles from './AdminPage.module.css'

type Section = 'profile' | 'experience' | 'education' | 'mechanisms' | 'projects' | 'articles'
type Document = Record<Section, unknown>

const sectionLabels: Record<Section, string> = {
  profile: 'Profile',
  experience: 'Work history',
  education: 'Education',
  mechanisms: 'Site index',
  projects: 'Projects',
  articles: 'Articles',
}

const seed: Document = {
  profile,
  experience,
  education,
  mechanisms,
  projects,
  articles,
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...(init?.method && init.method !== 'GET' ? { 'X-Requested-With': 'Timire-CMS' } : {}),
      ...init?.headers,
    },
    credentials: 'same-origin',
  })
  const result = (await response.json().catch(() => ({}))) as { error?: string } & T
  if (!response.ok) throw new Error(result.error ?? `Request failed (${response.status})`)
  return result
}

export default function AdminPage() {
  const [view, setView] = useState<'loading' | 'setup' | 'login' | 'editor'>('loading')
  const [active, setActive] = useState<Section>('profile')
  const [draft, setDraft] = useState<Document | null>(null)
  const [published, setPublished] = useState<Document | null>(null)
  const [editors, setEditors] = useState<Partial<Record<Section, string>>>({})
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [login, setLogin] = useState({ username: '', password: '' })
  const [setup, setSetup] = useState({ token: '', username: '', password: '' })
  const [mediaUrl, setMediaUrl] = useState('')

  const loadContent = async () => {
    const data = await request<{ draft: Document; published: Document }>('/api/admin/content')
    setDraft(data.draft)
    setPublished(data.published)
    setEditors(Object.fromEntries(Object.keys(sectionLabels).map((key) => [
      key,
      JSON.stringify(data.draft[key as Section], null, 2),
    ])) as Partial<Record<Section, string>>)
    setView('editor')
  }

  useEffect(() => {
    let active = true
    async function initialize() {
      try {
        const status = await request<{ setupRequired: boolean }>('/api/admin/setup-status')
        if (!active) return
        if (status.setupRequired) {
          setView('setup')
          return
        }
        const session = await request<{ authenticated: boolean }>('/api/admin/session')
        if (!active) return
        if (session.authenticated) await loadContent()
        else setView('login')
      } catch (reason) {
        if (active) {
          setError(reason instanceof Error ? reason.message : 'The admin service could not be reached.')
          setView('login')
        }
      }
    }
    void initialize()
    return () => {
      active = false
    }
  }, [])

  const hasUnpublishedChanges = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(published),
    [draft, published],
  )

  const submitSetup = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await request('/api/admin/setup', {
        method: 'POST',
        body: JSON.stringify({ ...setup, seed }),
      })
      await loadContent()
      setNotice('Owner account created. Keep the setup token private; it has been consumed.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Owner setup failed.')
    } finally {
      setBusy(false)
    }
  }

  const submitLogin = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await request('/api/admin/login', { method: 'POST', body: JSON.stringify(login) })
      await loadContent()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  const parseEditors = () => {
    if (!draft) throw new Error('Draft content is not loaded.')
    return Object.fromEntries(
      Object.keys(sectionLabels).map((key) => {
        try {
          return [key, JSON.parse(editors[key as Section] ?? 'null')]
        } catch {
          throw new Error(`${sectionLabels[key as Section]} contains invalid JSON.`)
        }
      }),
    ) as Document
  }

  const saveDraft = async () => {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const content = parseEditors()
      await request('/api/admin/content', { method: 'PUT', body: JSON.stringify({ content }) })
      setDraft(content)
      setEditors(Object.fromEntries(Object.keys(sectionLabels).map((key) => [
        key,
        JSON.stringify(content[key as Section], null, 2),
      ])) as Partial<Record<Section, string>>)
      setNotice('Draft saved on the server. It is not public until you publish it.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Draft could not be saved.')
    } finally {
      setBusy(false)
    }
  }

  const publish = async () => {
    if (!window.confirm('Publish the saved draft to the public portfolio?')) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const content = parseEditors()
      await request('/api/admin/content', { method: 'PUT', body: JSON.stringify({ content }) })
      await request('/api/admin/publish', { method: 'POST', body: '{}' })
      setDraft(content)
      setPublished(content)
      setNotice('Published. The public portfolio will use this edition on its next load.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Publishing failed.')
    } finally {
      setBusy(false)
    }
  }

  const signOut = async () => {
    try {
      await request('/api/admin/logout', { method: 'POST', body: '{}' })
      setDraft(null)
      setPublished(null)
      setView('login')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not sign out.')
    }
  }

  const uploadImage = async (file?: File) => {
    if (!file) return
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onerror = () => reject(new Error('The selected image could not be read.'))
        reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
        reader.readAsDataURL(file)
      })
      const result = await request<{ url: string }>('/api/admin/media', {
        method: 'POST',
        body: JSON.stringify({ name: file.name, type: file.type, data }),
      })
      setMediaUrl(result.url)
      setNotice('Image stored on the server. Add this path to a profile portrait or project plate.')
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Image upload failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Timire Machine / restricted desk</p>
        <h1>Editorial control room</h1>
        <p>One owner. Server-held credentials. Drafts remain sealed until explicitly published.</p>
      </header>

      {error && <p className={styles.error} role="alert">{error}</p>}
      {notice && <p className={styles.notice} role="status">{notice}</p>}

      {view === 'loading' && <p aria-busy="true">Checking the archive lock…</p>}
      {view === 'setup' && (
        <form className={styles.auth} onSubmit={submitSetup}>
          <h2>First-owner registration</h2>
          <p>Registration is available only while the owner account does not exist. Use the one-time token generated on the server.</p>
          <label>Setup token<input required autoComplete="one-time-code" value={setup.token} onChange={(event) => setSetup({ ...setup, token: event.target.value })} /></label>
          <label>Owner username<input required autoComplete="username" value={setup.username} onChange={(event) => setSetup({ ...setup, username: event.target.value })} /></label>
          <label>Password (at least 14 characters)<input required minLength={14} type="password" autoComplete="new-password" value={setup.password} onChange={(event) => setSetup({ ...setup, password: event.target.value })} /></label>
          <button disabled={busy}>{busy ? 'Creating account…' : 'Create owner account'}</button>
        </form>
      )}
      {view === 'login' && (
        <form className={styles.auth} onSubmit={submitLogin}>
          <h2>Owner sign-in</h2>
          <label>Username<input required autoComplete="username" value={login.username} onChange={(event) => setLogin({ ...login, username: event.target.value })} /></label>
          <label>Password<input required type="password" autoComplete="current-password" value={login.password} onChange={(event) => setLogin({ ...login, password: event.target.value })} /></label>
          <button disabled={busy}>{busy ? 'Checking credentials…' : 'Unlock desk'}</button>
        </form>
      )}
      {view === 'editor' && draft && (
        <>
          <div className={styles.toolbar}>
            <p>{hasUnpublishedChanges ? 'Draft differs from the published edition.' : 'Draft and published editions match.'}</p>
            <div>
              <button onClick={saveDraft} disabled={busy}>Save draft</button>
              <button onClick={publish} disabled={busy}>Publish</button>
              <button className={styles.secondary} onClick={signOut} disabled={busy}>Sign out</button>
            </div>
          </div>
          <section className={styles.workspace} aria-label="Portfolio content editor">
            <nav className={styles.tabs} aria-label="Content sections">
              {(Object.keys(sectionLabels) as Section[]).map((section) => (
                <button key={section} aria-current={active === section ? 'page' : undefined} onClick={() => setActive(section)}>
                  {sectionLabels[section]}
                </button>
              ))}
            </nav>
            <div className={styles.editor}>
              <h2>{sectionLabels[active]}</h2>
              <p>Edit the complete section as JSON. Save draft validates every section before storing it.</p>
              <label className={styles.jsonLabel} htmlFor="content-json">{sectionLabels[active]} data</label>
              <textarea
                id="content-json"
                spellCheck={false}
                value={editors[active] ?? ''}
                onChange={(event) => setEditors({ ...editors, [active]: event.target.value })}
              />
            </div>
          </section>
          <section className={styles.media}>
            <div>
              <h2>Image evidence</h2>
              <p>Upload JPEG, PNG or WebP (up to 5 MB). Images are stored outside the app bundle.</p>
            </div>
            <label className={styles.upload}>Choose image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => void uploadImage(event.target.files?.[0])} /></label>
            {mediaUrl && <p className={styles.mediaPath}>Stored path: <code>{mediaUrl}</code></p>}
          </section>
        </>
      )}
      <footer className={styles.footer}>No public registration. No third-party identity provider. The record stays on the server.</footer>
    </main>
  )
}

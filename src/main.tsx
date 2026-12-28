import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/latin-400-italic.css'
import '@fontsource/newsreader/latin-500.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/typography.css'
import './styles/layout.css'
import './styles/textures.css'
import './styles/motion.css'
import { App } from './app/App'
import { loadPublishedContent } from './data/runtimeContent'

async function start() {
  const isAdminLocation = window.location.hostname === 'admin.timire.co.zw' ||
    window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/')
  if (import.meta.env.VITE_CMS === 'on' && import.meta.env.PROD && !isAdminLocation) {
    try {
      await loadPublishedContent()
    } catch (error) {
      console.error('Could not load the latest published portfolio content; showing the bundled edition.', error)
    }
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()

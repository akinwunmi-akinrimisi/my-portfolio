import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { currentPage, movedAnchor } from './pages'
import './index.css'

const page = currentPage(window.location.pathname)
const moved = movedAnchor(page, window.location.hash)

if (moved) {
  window.location.replace(moved)
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}

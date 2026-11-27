import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { db, seedDatabase } from './db'

// DEV ONLY: expose db in the browser console while running `npm run dev`.
// Vite replaces import.meta.env.DEV with true (dev) or false (build), so the live site never runs this line.
if (import.meta.env.DEV) { window.db = db }

seedDatabase().then(() => {
  createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
})

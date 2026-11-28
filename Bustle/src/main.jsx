import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { db, seedDatabase } from './db'
// DEV ONLY: expose db in the browser console while running `npm run dev`.
// Vite replaces import.meta.env.DEV with true (dev) or false (build), so the live site never runs this line.
if (import.meta.env.DEV) { window.db = db }

// PERSISTENT STORAGE: ask the browser not to clear Bustle's data (IndexedDB) when the phone is low on space.
// FEATURE DETECTION: check BOTH levels exist first; && stops at the first missing one, so old browsers skip this instead of crashing.
if (navigator.storage && navigator.storage.persist) {
  // PROMISE: persist() answers later (it may need to ask the user), so .then receives true/false when it arrives
  navigator.storage.persist().then(granted => {
    if (import.meta.env.DEV) console.log('Persistent storage granted:', granted)
  })
}

seedDatabase().then(() => {
  createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
})

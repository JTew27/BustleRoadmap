import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { db, seedDatabase } from './db'


window.db = db // make the database available in the browser console for debugging

seedDatabase().then(() => {
  createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
})

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MultisensoryApp from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MultisensoryApp />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import StopwatchTimer from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StopwatchTimer />
  </StrictMode>,
)

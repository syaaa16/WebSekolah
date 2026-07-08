import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './style/button.css'
import './style/input.css'
import './style/pages.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/patua-one'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { MoodProvider } from './context/MoodContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MoodProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </MoodProvider>
  </StrictMode>,
)

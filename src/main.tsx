// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Previous site: ./App.tsx (untouched)
import App from './desk/DeskApp.tsx'

createRoot(document.getElementById('root')!).render(
  
    <App />
  ,
)

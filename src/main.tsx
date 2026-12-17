import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { iniciarActualizaciones } from './platform/actualizacion'
import { protegerToques } from './platform/toques'

// Funciona sin conexión. Si hay versión nueva no se recarga sola: se avisa en la Zona de mayores.
iniciarActualizaciones()
protegerToques()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

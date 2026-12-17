import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { iniciarActualizaciones } from './platform/actualizacion'

// Funciona sin conexión. Si hay versión nueva no se recarga sola: se avisa en la Zona de mayores.
iniciarActualizaciones()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

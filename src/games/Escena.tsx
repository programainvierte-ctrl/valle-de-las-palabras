import type { CSSProperties, ReactNode } from 'react'
import { audio } from '../audio/engine'
import './juegos.css'

const FONDOS: Record<string, string> = {
  castillo: 'linear-gradient(#fde6ef, #f6d4e6 55%, #d7ecc4 55%)',
  estanque: 'linear-gradient(#d8f1ec, #bfe8de 60%, #9ed9cc)',
  bosque: 'linear-gradient(#e7f0d8, #c9ddb0 60%, #a6cf86)',
  nubes: 'linear-gradient(#bfe3f7, #fde3cf)',
  plaza: 'linear-gradient(#fff3c4, #f7dc7a 70%, #f2cf63)',
  rincon: 'linear-gradient(#2e3a66, #3f4a80)',
}

/** Marco de cada juego: fondo del lugar y casita grande para volver al mapa. */
export function Escena({ lugar, alCasita, children, estilo }: { lugar: string; alCasita: () => void; children: ReactNode; estilo?: CSSProperties }) {
  return (
    <div className="escena" style={{ background: FONDOS[lugar], ...estilo }}>
      {children}
      <button className="casita" aria-label="Volver al mapa" onPointerDown={() => { audio.toque(); alCasita() }}>
        <svg viewBox="0 0 100 100" width={64} height={64} aria-hidden>
          <path d="M14 50 L50 18 L86 50Z" fill="#d96f98" /><rect x={24} y={46} width={52} height={40} rx={8} fill="#fbd9e5" /><rect x={42} y={60} width={16} height={26} rx={5} fill="#b07a4f" />
        </svg>
      </button>
    </div>
  )
}

/** Botón grande para manos de 3 años: ≥96 px, sin texto. Responde a cualquier dedo, aunque haya una palma apoyada o el adulto esté tocando su franja. */
export function Tocable({ alTocar, children, clase = '', etiqueta, estilo }: { alTocar: () => void; children: ReactNode; clase?: string; etiqueta: string; estilo?: CSSProperties }) {
  return (
    <button className={`tocable ${clase}`} aria-label={etiqueta} style={estilo}
      onPointerDown={() => { audio.toque(); alTocar() }}>
      {children}
    </button>
  )
}

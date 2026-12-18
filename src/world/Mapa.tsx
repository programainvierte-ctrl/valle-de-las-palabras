import { useState, type ReactNode } from 'react'
import { audio } from '../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../characters'
import type { Pose } from '../characters'
import './mapa.css'
import '../coach/ayuda.css'
import { NOMBRE_LUGAR } from '../content/ayuda'

import type { Lugar } from '../games/tipos'

/** Momento del día: es el único «reloj» que ve la niña. */
export type Luz = 'manana' | 'atardecer' | 'noche'

const CIELO: Record<Luz, [string, string]> = {
  manana: ['#bfe3f7', '#fff1e4'],
  atardecer: ['#f7b8a0', '#fbd9e5'],
  noche: ['#2e3a66', '#5b5f93'],
}

/** El mapa del valle: cinco lugares y el Rincón Tranquilo. Elige ella. */
export function Mapa({ luz = 'manana', alElegir, ruta = [], soloRincon = false, estrellas = 0, alTesoro }: {
  luz?: Luz; alElegir?: (l: Lugar) => void; ruta?: Lugar[]; soloRincon?: boolean; estrellas?: number; alTesoro?: () => void
}) {
  const [activo, setActivo] = useState<Lugar | null>(null)
  const tocar = (l: Lugar) => {
    audio.toque()
    setActivo(l)
    if (soloRincon && l !== 'rincon') { window.setTimeout(() => setActivo(null), 1600); return }
    window.setTimeout(() => { setActivo((a) => (a === l ? null : a)); alElegir?.(l) }, 700)
  }
  const pose = (l: Lugar): Pose => (soloRincon && l !== 'rincon' ? 'sonolienta' : activo === l ? 'contenta' : 'saludando')
  const noche = luz === 'noche'

  return (
    <div className="mapa" style={{ background: `linear-gradient(${CIELO[luz][0]}, ${CIELO[luz][1]})` }}>
      <svg className="mapa-fondo" viewBox="0 0 1366 1024" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {/* Sol o luna */}
        {noche ? <circle cx={1180} cy={130} r={46} fill="#fdf1e6" /> : <circle cx={1180} cy={130} r={60} fill="#f7dc7a" opacity={0.9} />}
        {noche && [...Array(24)].map((_, i) => (
          <circle key={i} cx={(i * 157) % 1366} cy={40 + ((i * 89) % 300)} r={2 + (i % 3)} fill="#fff" opacity={0.8} />
        ))}
        {/* Estrellas del valle: una por juego terminado. Nunca se pierden. */}
        {[...Array(Math.min(estrellas, 60))].map((_, i) => (
          <path key={`e${i}`} transform={`translate(${60 + ((i * 97) % 1240)} ${30 + ((i * 53) % 150)}) scale(0.32)`} d="M0 -30 L9 -9 L30 -8 L13 5 L19 27 L0 15 L-19 27 L-13 5 L-30 -8 L-9 -9Z" fill="#f7dc7a" opacity={0.9} />
        ))}
        {/* Nubes */}
        <g className="flota" fill="#fff" opacity={noche ? 0.25 : 0.9}>
          <ellipse cx={980} cy={210} rx={120} ry={46} />
          <ellipse cx={1060} cy={180} rx={80} ry={50} />
          <ellipse cx={240} cy={120} rx={90} ry={32} />
        </g>
        {/* Colinas en capas (papel recortado) */}
        <path d="M 0 520 Q 300 400 640 500 T 1366 470 L 1366 1024 L 0 1024 Z" fill="#b7d99a" />
        <path d="M 0 620 Q 380 520 760 620 T 1366 600 L 1366 1024 L 0 1024 Z" fill="#8db36b" />
        <path d="M 0 760 Q 420 680 820 760 T 1366 740 L 1366 1024 L 0 1024 Z" fill="#a6cf86" />
        {/* Estanque */}
        <ellipse cx={330} cy={800} rx={210} ry={70} fill="#9ed9cc" />
        <ellipse cx={330} cy={790} rx={170} ry={46} fill="#bfe8de" opacity={0.7} />
        {/* Castillo pequeño */}
        <g transform="translate(250 330)">
          <rect x={0} y={60} width={170} height={120} rx={14} fill="#fbd9e5" />
          <rect x={-20} y={20} width={50} height={160} rx={12} fill="#f4a6c0" />
          <rect x={140} y={20} width={50} height={160} rx={12} fill="#f4a6c0" />
          <path d="M -26 24 L 5 -26 L 36 24 Z" fill="#c9b3e6" />
          <path d="M 134 24 L 165 -26 L 196 24 Z" fill="#c9b3e6" />
          <path d="M 60 180 L 60 130 Q 85 100 110 130 L 110 180 Z" fill="#d96f98" />
          <circle cx={30} cy={110} r={10} fill="#8db36b" /><circle cx={140} cy={120} r={10} fill="#8db36b" />
        </g>
        {/* Bosque */}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${900 + i * 90} ${470 + (i % 2) * 40})`}>
            <rect x={-8} y={60} width={16} height={60} rx={6} fill="#b07a4f" />
            <circle cx={0} cy={40} r={52} fill={i % 2 ? '#5f8a45' : '#7aa75a'} />
          </g>
        ))}
        {/* Plaza */}
        <g transform="translate(700 760)">
          <ellipse cx={0} cy={60} rx={170} ry={44} fill="#f7dc7a" />
          <path d="M -70 40 L -70 -20 L 70 -20 L 70 40" stroke="#d9a55b" strokeWidth={10} fill="none" />
          <path d="M -90 -20 Q -60 -60 0 -60 Q 60 -60 90 -20 Z" fill="#f4a6c0" />
          <path d="M -90 -20 L -60 -20 L -75 0 Z M -30 -20 L 0 -20 L -15 0 Z M 30 -20 L 60 -20 L 45 0 Z" fill="#fff" opacity={0.8} />
        </g>
        {/* Gato y perro del valle */}
        <g transform="translate(560 640)">
          <ellipse cx={0} cy={0} rx={26} ry={20} fill="#f7c59f" />
          <circle cx={-18} cy={-18} r={16} fill="#f7c59f" />
          <path d="M -30 -28 L -28 -44 L -18 -32 Z M -12 -32 L -4 -44 L -2 -26 Z" fill="#f7c59f" />
          <path d="M 24 -4 Q 44 -20 36 -36" stroke="#f7c59f" strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={-22} cy={-20} r={2} fill="#4a3b47" /><circle cx={-13} cy={-20} r={2} fill="#4a3b47" />
        </g>
        <g transform="translate(1150 560)">
          <ellipse cx={0} cy={0} rx={30} ry={22} fill="#fdf1e6" />
          <circle cx={24} cy={-20} r={18} fill="#fdf1e6" />
          <ellipse cx={36} cy={-14} rx={8} ry={14} fill="#b07a4f" transform="rotate(-20 36 -14)" />
          <circle cx={22} cy={-22} r={2} fill="#4a3b47" /><circle cx={40} cy={-16} r={3} fill="#4a3b47" />
          <path d="M -28 -4 Q -44 -18 -38 -28" stroke="#fdf1e6" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      </svg>

      <Boton lugar="castillo" estilo={{ left: '17%', top: '34%' }} activo={activo === 'castillo'} alTocar={tocar} ruta={ruta.includes('castillo')} dormido={soloRincon}>
        <Lia pose={pose('castillo')} tamano={130} />
      </Boton>
      <Boton lugar="estanque" estilo={{ left: '20%', top: '66%' }} activo={activo === 'estanque'} alTocar={tocar} ruta={ruta.includes('estanque')} dormido={soloRincon}>
        <Calma pose={pose('estanque')} tamano={130} />
      </Boton>
      <Boton lugar="bosque" estilo={{ left: '74%', top: '46%' }} activo={activo === 'bosque'} alTocar={tocar} ruta={ruta.includes('bosque')} dormido={soloRincon}>
        <Roco pose={pose('bosque')} tamano={140} />
      </Boton>
      <Boton lugar="nubes" estilo={{ left: '62%', top: '10%' }} activo={activo === 'nubes'} alTocar={tocar} ruta={ruta.includes('nubes')} dormido={soloRincon}>
        <Chispa pose={pose('nubes')} tamano={120} />
      </Boton>
      <Boton lugar="plaza" estilo={{ left: '50%', top: '66%' }} activo={activo === 'plaza'} alTocar={tocar} ruta={ruta.includes('plaza')} dormido={soloRincon}>
        <Toldo />
      </Boton>
      <Boton lugar="rincon" estilo={{ left: '82%', top: '72%' }} activo={activo === 'rincon'} alTocar={tocar} ruta={ruta.includes('rincon')} dormido={false}>
        <Luna />
      </Boton>
      {alTesoro && (
        <button className="lugar tesoro-boton" style={{ left: '7%', top: '76%' }} aria-label="Mi tesoro" onPointerDown={() => { audio.toque(); alTesoro() }}>
          <Cofre />
          <span className="lugar-cartel" aria-hidden>Su tesoro</span>
        </button>
      )}
    </div>
  )
}

function Boton({ lugar, estilo, activo, alTocar, children, ruta, dormido }: {
  lugar: Lugar; estilo: React.CSSProperties; activo: boolean; alTocar: (l: Lugar) => void; children: ReactNode; ruta?: boolean; dormido?: boolean
}) {
  return (
    <button
      className={`lugar ${activo ? 'lugar-activo' : ''} ${ruta ? 'lugar-ruta' : ''} ${dormido ? 'lugar-dormido' : ''}`}
      style={estilo}
      aria-label={lugar}
      onPointerDown={() => alTocar(lugar)} // responde a cualquier dedo: puede haber una palma apoyada o el dedo del adulto en su franja
    >
      {children}
      <span className="lugar-cartel" aria-hidden>{NOMBRE_LUGAR[lugar]}</span>
    </button>
  )
}

function Toldo() {
  return (
    <svg viewBox="0 0 120 120" width={120} height={120} aria-hidden>
      <rect x={20} y={50} width={80} height={56} rx={10} fill="#fdf1e6" />
      <path d="M 10 54 Q 60 10 110 54 Z" fill="#f7dc7a" />
      <circle cx={42} cy={84} r={10} fill="#8db36b" /><circle cx={66} cy={86} r={10} fill="#f4a6c0" /><circle cx={84} cy={80} r={8} fill="#f7c59f" />
    </svg>
  )
}

function Luna() {
  return (
    <svg viewBox="0 0 120 120" width={110} height={110} aria-hidden>
      <circle cx={60} cy={60} r={52} fill="#2e3a66" />
      <path d="M 74 30 A 32 32 0 1 0 74 90 A 24 24 0 1 1 74 30 Z" fill="#fdf1e6" />
      <circle cx={34} cy={36} r={3} fill="#f7dc7a" /><circle cx={90} cy={70} r={2.5} fill="#f7dc7a" />
    </svg>
  )
}

export function Cofre({ tamano = 110 }: { tamano?: number }) {
  return (
    <svg viewBox="0 0 120 100" width={tamano} height={tamano * 100 / 120} aria-hidden>
      <rect x={14} y={40} width={92} height={50} rx={10} fill="#d9a55b" />
      <path d="M 14 44 Q 14 12 60 12 Q 106 12 106 44 Z" fill="#f4a6c0" />
      <rect x={14} y={40} width={92} height={8} fill="#b07a4f" />
      <rect x={52} y={38} width={16} height={22} rx={4} fill="#f7dc7a" />
      <circle cx={60} cy={52} r={3} fill="#b07a4f" />
      <circle cx={30} cy={22} r={4} fill="#fff" opacity={0.7} />
    </svg>
  )
}

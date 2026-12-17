import { useMemo, useRef, useState } from 'react'

/** Gesto de adulto: mantener 3 s un candado pequeño y luego resolver una suma sencilla. */
export function CandadoAdulto({ alAbrir }: { alAbrir: () => void }) {
  const t = useRef<number | undefined>(undefined)
  const [cargando, setCargando] = useState(false)
  const [suma, setSuma] = useState(false)
  const soltar = () => { window.clearTimeout(t.current); setCargando(false) }
  if (suma) return <Suma alAcertar={alAbrir} alCancelar={() => setSuma(false)} />
  return (
    <button
      className={`candado ${cargando ? 'candado-cargando' : ''}`}
      aria-label="Zona de mayores: mantener pulsado"
      onPointerDown={() => { window.clearTimeout(t.current); setCargando(true); t.current = window.setTimeout(() => { setCargando(false); setSuma(true) }, 3000) }}
      onPointerUp={soltar}
      onPointerLeave={soltar}
      onPointerCancel={soltar}
      onContextMenu={(e) => e.preventDefault()}
    >
      <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden>
        <rect x={5} y={11} width={14} height={10} rx={3} fill="currentColor" />
        <path d="M 8 11 V 8 a 4 4 0 0 1 8 0 V 11" stroke="currentColor" strokeWidth={2.4} fill="none" />
      </svg>
    </button>
  )
}

function Suma({ alAcertar, alCancelar }: { alAcertar: () => void; alCancelar: () => void }) {
  const { a, b, opciones } = useMemo(() => {
    const a = 6 + Math.floor(Math.random() * 7)
    const b = 5 + Math.floor(Math.random() * 7)
    const r = a + b
    const opciones = [r, r + 3, r - 2].sort(() => Math.random() - 0.5)
    return { a, b, opciones }
  }, [])
  return (
    <div className="velo-adulto" role="dialog" aria-label="Solo para mayores">
      <div className="tarjeta-adulto">
        <p className="m-titulo">Solo para mayores</p>
        <p className="m-suma">¿Cuánto es {a} + {b}?</p>
        <div className="m-fila">
          {opciones.map((o) => (
            <button key={o} className="m-boton" onClick={() => (o === a + b ? alAcertar() : alCancelar())}>{o}</button>
          ))}
        </div>
        <button className="m-enlace" onClick={alCancelar}>Volver al juego</button>
      </div>
    </div>
  )
}

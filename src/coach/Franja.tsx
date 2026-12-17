import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lado } from '../data/modelo'
import type { Propuesta } from '../games/tipos'
import { cronograma, trocear } from './silabas'
import './franja.css'

const ETIQUETA: Record<Propuesta['tipo'], string> = {
  leer: 'Lee en voz alta', comentario: 'Comenta y espera', eleccion: 'Pregunta y espera', hueco: 'Deja el hueco y espera',
  elogio: 'Si quieres, elogia', objetivo: 'Tu objetivo', nota: 'Para ti',
}

/**
 * Franja del adulto: estrecha, en su lado, una propuesta cada vez (máx. 2 líneas).
 * - Tocar el texto = «ha terminado su turno»: respiro de 2 s y siguiente propuesta.
 * - Botón corazón = «acabo de elogiar»: celebración suave del personaje.
 */
export function Franja({ propuestas, lado, tamano, marcador, sps, alElogiar, alMantener }: {
  propuestas: Propuesta[]; lado: Lado; tamano: number; marcador: boolean; sps: number; alElogiar: () => void
  /** Solo Lidcombe con feedback de tartamudeo activado: pulsación mantenida = contador discreto, sin efecto en pantalla. */
  alMantener?: () => void
}) {
  const largo = useRef<{ t?: number; hecho: boolean }>({ hecho: false })
  const empezarPulsar = () => {
    if (!alMantener) return
    largo.current.hecho = false
    largo.current.t = window.setTimeout(() => { largo.current.hecho = true; alMantener() }, 700)
  }
  const soltar = () => window.clearTimeout(largo.current.t)
  const tocarCorazon = () => {
    if (largo.current.hecho) { largo.current.hecho = false; return }
    alElogiar()
  }
  const [i, setI] = useState(0)
  const [respiro, setRespiro] = useState(false)
  const clave = propuestas.map((p) => p.texto).join('|')
  useEffect(() => { setI(0); setRespiro(false) }, [clave])
  const actual = propuestas[Math.min(i, propuestas.length - 1)]

  const siguiente = () => {
    if (respiro || propuestas.length <= 1) return
    setRespiro(true)
    window.setTimeout(() => { setI((x) => (x + 1) % propuestas.length); setRespiro(false) }, 2000)
  }

  return (
    <aside className={`franja franja-${lado}`} style={{ fontSize: tamano }} aria-label="Franja del adulto">
      <button className="franja-texto" onClick={siguiente} aria-label="Siguiente propuesta">
        {respiro ? <Hoja /> : actual && (
          <>
            <span className="franja-etiqueta">{ETIQUETA[actual.tipo]}</span>
            <Guion texto={actual.texto} marcador={marcador && actual.tipo === 'leer'} sps={sps} />
          </>
        )}
      </button>
      <button className="franja-elogio" onClick={tocarCorazon} onPointerDown={empezarPulsar} onPointerUp={soltar} onPointerLeave={soltar} onPointerCancel={soltar}
        onContextMenu={(e) => e.preventDefault()} aria-label="Acabo de elogiar">♥</button>
    </aside>
  )
}

/** Frase con las pausas marcadas y, si se quiere, un marcador (luciérnaga) que avanza a ritmo pausado. */
function Guion({ texto, marcador, sps }: { texto: string; marcador: boolean; sps: number }) {
  const trozos = useMemo(() => trocear(texto), [texto])
  const tiempos = useMemo(() => cronograma(trozos, sps), [trozos, sps])
  const [k, setK] = useState(-1)
  const timers = useRef<number[]>([])
  useEffect(() => {
    timers.current.forEach(clearTimeout)
    setK(-1)
    if (!marcador) return
    timers.current = tiempos.map((t, n) => window.setTimeout(() => setK(n), 600 + t))
    timers.current.push(window.setTimeout(() => setK(trozos.length), 600 + (tiempos.at(-1) ?? 0) + 1200))
    return () => timers.current.forEach(clearTimeout)
  }, [tiempos, marcador, trozos.length])
  return (
    <span className="guion">
      {trozos.map((t, n) => t.tipo === 'pausa'
        ? <span key={n} className={`guion-pausa ${k === n ? 'activo' : ''}`}> · </span>
        : <span key={n} className={`guion-palabra ${k === n ? 'activo' : ''} ${marcador && k > n ? 'leida' : ''}`}>{t.texto} </span>)}
    </span>
  )
}

function Hoja() {
  return (
    <svg className="franja-hoja" viewBox="0 0 40 40" width={34} height={34} aria-hidden>
      <path d="M 20 4 Q 34 14 20 36 Q 6 14 20 4 Z" fill="#8db36b" />
      <path d="M 20 8 L 20 34" stroke="#5f8a45" strokeWidth={2} />
    </svg>
  )
}

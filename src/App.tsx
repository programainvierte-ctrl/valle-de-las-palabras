import { useEffect, useRef, useState } from 'react'
import { audio } from './audio/engine'
import { Lia } from './characters'
import { mayores, paraNina } from './content/es'
import { esAppInstalada, pantallaDespierta, pedirPersistencia } from './platform/plataforma'
import { HojaEstilo } from './screens/HojaEstilo'
import { Mapa } from './world/Mapa'
import './app.css'

type Pantalla = 'inicio' | 'mapa' | 'estilo'

export default function App() {
  const [pantalla, setPantalla] = useState<Pantalla>(() => (location.hash === '#estilo' ? 'estilo' : 'inicio'))

  useEffect(() => {
    if (esAppInstalada()) void pedirPersistencia()
  }, [])

  const jugar = async () => {
    await audio.despertar() // el audio solo arranca dentro de un gesto
    audio.celebracion()
    void pantallaDespierta(true)
    setPantalla('mapa')
  }

  if (pantalla === 'estilo') return <HojaEstilo alVolver={() => { location.hash = ''; setPantalla('inicio') }} />
  if (pantalla === 'mapa')
    return (
      <>
        <Mapa />
        <CandadoAdulto alAbrir={() => { void pantallaDespierta(false); setPantalla('inicio') }} />
      </>
    )

  return (
    <main className="inicio">
      <h1>{mayores.tituloApp}</h1>
      <Lia pose="saludando" tamano={260} />
      <p className="inicio-saludo">{paraNina.saludoLia}</p>
      <button className="boton-jugar" onClick={jugar}>{mayores.botonJugar}</button>
      <button className="enlace-mayores" onClick={() => { location.hash = 'estilo'; setPantalla('estilo') }}>
        {mayores.hojaEstilo}
      </button>
      <p className="aviso">{mayores.avisoNoSanitario}</p>
    </main>
  )
}

/** Gesto de adulto: mantener 3 segundos un candado pequeño. (La suma llega en la Fase 2.) */
function CandadoAdulto({ alAbrir }: { alAbrir: () => void }) {
  const t = useRef<number | undefined>(undefined)
  const [cargando, setCargando] = useState(false)
  const soltar = () => { window.clearTimeout(t.current); setCargando(false) }
  return (
    <button
      className={`candado ${cargando ? 'candado-cargando' : ''}`}
      aria-label="Zona de mayores"
      onPointerDown={() => { setCargando(true); t.current = window.setTimeout(alAbrir, 3000) }}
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

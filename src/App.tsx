import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from './data/db'
import { audio } from './audio/engine'
import { ponerColores } from './characters/colores'
import { Lia } from './characters'
import { mayores, paraNina } from './content/es'
import { useAjustes } from './data/hooks'
import { Bienvenida } from './parents/Bienvenida'
import { CandadoAdulto } from './parents/Cierre'
import { ZonaMayores } from './parents/ZonaMayores'
import { HojaEstilo } from './screens/HojaEstilo'
import { Sesion } from './session/Sesion'
import { guardarEstado, recuperarSesionCaducada } from './session/estado'
import { TiempoEspecial } from './special/TiempoEspecial'
import { RedDeSeguridad } from './platform/RedDeSeguridad'
import './app.css'
import './parents/mayores.css'

type Pantalla = 'portada' | 'mapa' | 'mayores' | 'bienvenida' | 'estilo' | 'especial'

export default function App() {
  // Si algo falla fuera de un juego, se vuelve a cargar en calma en vez de dejar la pantalla en blanco.
  return <RedDeSeguridad alFallar={() => { guardarEstado(null); location.reload() }}><Contenido /></RedDeSeguridad>
}

function Contenido() {
  const { ajustes, cargando } = useAjustes()
  const [pantalla, setPantalla] = useState<Pantalla>(() => (location.hash === '#estilo' ? 'estilo' : 'portada'))

  useEffect(() => { void recuperarSesionCaducada() }, [])
  const premios = useLiveQuery(() => db.recompensas.get('ella'), [])
  useEffect(() => { ponerColores({ capa: premios?.capa, bufanda: premios?.bufanda }) }, [premios?.capa, premios?.bufanda])
  // Recordatorio discreto para los adultos: a partir de las seis, si hoy no se ha anotado cómo ha hablado.
  const anotadoHoy = useLiveQuery(async () => !!(await db.severidad.get(hoy())), [], true)
  const recordar = !anotadoHoy && new Date().getHours() >= 18

  useEffect(() => {
    audio.musica = ajustes.musica
    audio.efectos = ajustes.efectos
  }, [ajustes.musica, ajustes.efectos])

  if (cargando) return <main className="inicio" />
  if (pantalla === 'estilo') return <HojaEstilo alVolver={() => { location.hash = ''; setPantalla('portada') }} />
  if (!ajustes.bienvenidaHecha || pantalla === 'bienvenida')
    return <Bienvenida inicial={ajustes} alTerminar={() => setPantalla(ajustes.bienvenidaHecha ? 'mayores' : 'portada')} />
  if (pantalla === 'especial') return <TiempoEspecial ajustes={ajustes} alSalir={() => setPantalla('portada')} />
  if (pantalla === 'mayores')
    return <ZonaMayores ajustes={ajustes} alSalir={() => setPantalla('portada')} alRepasarBienvenida={() => setPantalla('bienvenida')} alTiempoEspecial={() => setPantalla('especial')} />

  const jugar = async () => {
    await audio.despertar() // el audio solo arranca dentro de un gesto
    audio.celebracion()
    setPantalla('mapa')
  }

  if (pantalla === 'mapa')
    return <Sesion ajustes={ajustes} alSalir={() => setPantalla('portada')} alMayores={() => setPantalla('mayores')} />

  return (
    <main className="inicio">
      <h1>{mayores.tituloApp}</h1>
      <Lia pose="saludando" tamano={260} />
      <p className="inicio-saludo">{paraNina.saludoLia}</p>
      <button className="boton-jugar" onClick={jugar}>{mayores.botonJugar}</button>
      <button className="boton-especial" onClick={() => setPantalla('especial')}>Tiempo Especial · sin tablet</button>
      {recordar && <p className="inicio-recordatorio">Para los mayores: hoy aún no habéis anotado cómo ha hablado. Es un toque en la Zona de mayores (mantened pulsado el candado).</p>}
      <CandadoAdulto alAbrir={() => setPantalla('mayores')} />
    </main>
  )
}

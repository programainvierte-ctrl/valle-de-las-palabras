import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from './data/db'
import { audio } from './audio/engine'
import { voz } from './audio/voz'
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
import { GuiaInicial, guiaVista } from './coach/Ayuda'
import './coach/ayuda.css'
import './app.css'
import './parents/mayores.css'

type Pantalla = 'portada' | 'mapa' | 'mayores' | 'bienvenida' | 'estilo' | 'especial' | 'guia'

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
    voz.activa = ajustes.voz
  }, [ajustes.musica, ajustes.efectos, ajustes.voz])

  if (cargando) return <main className="inicio" />
  if (pantalla === 'estilo') return <HojaEstilo alVolver={() => { location.hash = ''; setPantalla('portada') }} />
  if (!ajustes.bienvenidaHecha || pantalla === 'bienvenida')
    return <Bienvenida inicial={ajustes} alTerminar={() => setPantalla(ajustes.bienvenidaHecha ? 'mayores' : 'portada')} />
  if (pantalla === 'especial') return <TiempoEspecial ajustes={ajustes} alSalir={() => setPantalla('portada')} />
  if (pantalla === 'mayores')
    return <ZonaMayores ajustes={ajustes} alSalir={() => setPantalla('portada')} alRepasarBienvenida={() => setPantalla('bienvenida')} alTiempoEspecial={() => setPantalla('especial')} />

  const jugar = async () => {
    voz.despertar() // la voz del iPad también se desbloquea solo dentro de un toque
    await audio.despertar() // el audio solo arranca dentro de un gesto
    audio.celebracion()
    // La primera vez, antes de jugar, la guía de cómo funciona todo.
    setPantalla(guiaVista() ? 'mapa' : 'guia')
  }

  if (pantalla === 'guia') return <GuiaInicial alTerminar={() => setPantalla(audio.listo ? 'mapa' : 'portada')} />

  if (pantalla === 'mapa')
    return <Sesion ajustes={ajustes} alSalir={() => setPantalla('portada')} alMayores={() => setPantalla('mayores')} />

  return (
    <main className="inicio">
      <h1>{mayores.tituloApp}</h1>
      <Lia pose="saludando" tamano={260} />
      <p className="inicio-saludo">{paraNina.saludoLia}</p>
      <button className="boton-jugar" onClick={jugar}>{mayores.botonJugar}</button>
      <p className="inicio-explica">Para jugar juntos: un adulto y ella, unos 10 minutos.</p>
      <button className="boton-como" onClick={() => setPantalla('guia')}>¿Cómo se juega?</button>
      <button className="boton-especial" onClick={() => setPantalla('especial')}>Tiempo Especial · sin tablet</button>
      <p className="inicio-explica">Tiempo Especial: 5 minutos de juego libre con ella, sin pantalla. La app solo os da una idea y avisa al acabar.</p>
      {recordar && <p className="inicio-recordatorio">Para los mayores: hoy aún no habéis anotado cómo ha hablado. Es un toque en la Zona de mayores (mantened pulsado el candado).</p>}
      <CandadoAdulto alAbrir={() => setPantalla('mayores')} />
    </main>
  )
}

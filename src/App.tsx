import { useEffect, useState } from 'react'
import { audio } from './audio/engine'
import { Lia } from './characters'
import { mayores, paraNina } from './content/es'
import { useAjustes } from './data/hooks'
import { Bienvenida } from './parents/Bienvenida'
import { CandadoAdulto } from './parents/Cierre'
import { ZonaMayores } from './parents/ZonaMayores'
import { pantallaDespierta } from './platform/plataforma'
import { HojaEstilo } from './screens/HojaEstilo'
import { Mapa } from './world/Mapa'
import './app.css'
import './parents/mayores.css'

type Pantalla = 'portada' | 'mapa' | 'mayores' | 'bienvenida' | 'estilo'

export default function App() {
  const { ajustes, cargando } = useAjustes()
  const [pantalla, setPantalla] = useState<Pantalla>(() => (location.hash === '#estilo' ? 'estilo' : 'portada'))

  useEffect(() => {
    audio.musica = ajustes.musica
    audio.efectos = ajustes.efectos
  }, [ajustes.musica, ajustes.efectos])

  if (cargando) return <main className="inicio" />
  if (pantalla === 'estilo') return <HojaEstilo alVolver={() => { location.hash = ''; setPantalla('portada') }} />
  if (!ajustes.bienvenidaHecha || pantalla === 'bienvenida')
    return <Bienvenida inicial={ajustes} alTerminar={() => setPantalla(ajustes.bienvenidaHecha ? 'mayores' : 'portada')} />
  if (pantalla === 'mayores')
    return <ZonaMayores ajustes={ajustes} alSalir={() => setPantalla('portada')} alRepasarBienvenida={() => setPantalla('bienvenida')} />

  const jugar = async () => {
    await audio.despertar() // el audio solo arranca dentro de un gesto
    audio.celebracion()
    void pantallaDespierta(true)
    setPantalla('mapa')
  }

  if (pantalla === 'mapa')
    return (
      <>
        <Mapa />
        <CandadoAdulto alAbrir={() => { void pantallaDespierta(false); setPantalla('mayores') }} />
      </>
    )

  return (
    <main className="inicio">
      <h1>{mayores.tituloApp}</h1>
      <Lia pose="saludando" tamano={260} />
      <p className="inicio-saludo">{paraNina.saludoLia}</p>
      <button className="boton-jugar" onClick={jugar}>{mayores.botonJugar}</button>
      <CandadoAdulto alAbrir={() => setPantalla('mayores')} />
    </main>
  )
}

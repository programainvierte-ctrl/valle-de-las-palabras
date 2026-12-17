import { audio, PENTATONICA } from '../audio/engine'
import { Calma, Chispa, Lia, NOMBRE_POSE, POSES, Roco, type Pose } from '../characters'
import { franja } from '../content/es'
import './hoja.css'

const COLORES: [string, string][] = [
  ['Rosa (acento)', 'var(--rosa)'], ['Lila', 'var(--lila)'], ['Verde agua', 'var(--verde-agua)'], ['Musgo', 'var(--musgo)'],
  ['Ocre', 'var(--ocre)'], ['Cielo', 'var(--cielo)'], ['Melocotón', 'var(--melocoton)'], ['Amarillo', 'var(--amarillo)'],
  ['Noche', 'var(--noche)'], ['Crema', 'var(--crema)'], ['Tinta', 'var(--tinta)'],
]

const ELENCO: [string, string, (p: { pose: Pose; tamano: number }) => React.ReactNode][] = [
  ['Lía', 'la princesa jardinera · castillo', (p) => <Lia {...p} />],
  ['Calma', 'la tortuga cuentacuentos · estanque', (p) => <Calma {...p} />],
  ['Roco', 'el oso forzudo · bosque', (p) => <Roco {...p} />],
  ['Chispa', 'la dragoncita mensajera · nubes', (p) => <Chispa {...p} />],
]

/** Hoja de estilo de la Fase 1: colores, letra, sonidos y los cuatro personajes con sus siete poses. */
export function HojaEstilo({ alVolver }: { alVolver: () => void }) {
  const sonar = async (f: () => void) => { await audio.despertar(); f() }
  return (
    <main className="hoja">
      <header className="hoja-cab">
        <h1>El Valle de las Palabras · hoja de estilo</h1>
        <button className="boton-adulto" onClick={alVolver}>Volver</button>
      </header>

      <section>
        <h2>Colores</h2>
        <div className="muestras">
          {COLORES.map(([n, c]) => (
            <div key={n} className="muestra"><span style={{ background: c }} />{n}</div>
          ))}
        </div>
      </section>

      <section>
        <h2>Letra</h2>
        <p className="ejemplo-franja">{franja.comentarioEjemplo}</p>
        <p className="ejemplo-franja">{franja.eleccionEjemplo}</p>
        <p>Nunito, letra redondeada de licencia abierta (SIL OFL 1.1), incluida en la app. Cuerpo mínimo de 17 px en la Zona de mayores.</p>
      </section>

      <section>
        <h2>Sonidos</h2>
        <div className="botones-sonido">
          <button className="boton-adulto" onClick={() => sonar(() => audio.toque())}>Toque</button>
          <button className="boton-adulto" onClick={() => sonar(() => audio.celebracion())}>Celebración suave</button>
          <button className="boton-adulto" onClick={() => sonar(() => audio.campanita())}>Campanita</button>
          <button className="boton-adulto" onClick={() => sonar(() => PENTATONICA.slice(0, 8).forEach((f, i) => audio.nota(f, i * 0.35, 1.4, 0.3)))}>Escala</button>
        </div>
      </section>

      {ELENCO.map(([nombre, desc, dibujar]) => (
        <section key={nombre}>
          <h2>{nombre} <small>{desc}</small></h2>
          <div className="poses">
            {POSES.map((pose) => (
              <figure key={pose}>
                {dibujar({ pose, tamano: 150 })}
                <figcaption>{NOMBRE_POSE[pose]}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}

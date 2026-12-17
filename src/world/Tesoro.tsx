import { useLiveQuery } from 'dexie-react-hooks'
import { COLECCIONES, RECOMPENSAS_INICIALES } from '../data/recompensas'
import { db } from '../data/db'
import { Dibujo } from '../games/Dibujos'
import { Escena, Tocable } from '../games/Escena'
import { Lia, Roco } from '../characters'
import { coloresAbiertos, siguienteColor } from '../characters/colores'
import { audio } from '../audio/engine'
import type { Lugar } from '../games/tipos'
import './tesoro.css'

const LUGARES: Lugar[] = ['castillo', 'estanque', 'bosque', 'nubes', 'plaza', 'rincon']
const COLOR: Record<Lugar, string> = { castillo: '#fbe0ea', estanque: '#d7efe9', bosque: '#e3efd3', nubes: '#e4e9f7', plaza: '#fdf1c9', rincon: '#ece4f5' }

/**
 * Su tesoro: el álbum de pegatinas (huecos suaves para las que faltan) y el jardín,
 * con una flor por cada día que habéis jugado. Nada se pierde nunca.
 */
export function Tesoro({ alVolver }: { alVolver: () => void }) {
  const r = useLiveQuery(() => db.recompensas.get('ella'), []) ?? RECOMPENSAS_INICIALES
  const flores = r.flores.slice(-40)
  // El cofre: cada sesión abre un color nuevo. Al tocar a Lía o a Roco cambian de color, y se quedan así en todo el valle.
  const abiertos = coloresAbiertos(r.cofre.length)
  const cambiar = (que: 'capa' | 'bufanda') => { audio.toque(); void db.recompensas.put({ ...r, [que]: siguienteColor(r[que], abiertos) }) }
  return (
    <Escena lugar="castillo" alCasita={alVolver}>
      <div className="tesoro aparece">
        <div className="tesoro-album">
          {LUGARES.map((l) => {
            const mias = r.pegatinas.filter((p) => p.startsWith(l + ':'))
            const ronda = mias.length % 10
            const vueltas = Math.floor(mias.length / 10)
            return (
              <div key={l} className="tesoro-pagina" style={{ background: COLOR[l] }}>
                {COLECCIONES[l].map((d, i) => {
                  const tiene = vueltas > 0 || i < ronda
                  return <span key={i} className={`tesoro-hueco ${tiene ? 'lleno' : ''}`}>{tiene ? <Dibujo id={d} tamano={44} /> : null}</span>
                })}
                {vueltas > 0 && <span className="tesoro-vueltas" aria-hidden>{'★'.repeat(Math.min(vueltas, 5))}</span>}
              </div>
            )
          })}
        </div>
        <div className="tesoro-jardin">
          <Tocable etiqueta="Cambiar el color de la capa de Lía" alTocar={() => cambiar('capa')}><Lia pose="contenta" tamano={150} /></Tocable>
          <Tocable etiqueta="Cambiar el color de la bufanda de Roco" alTocar={() => cambiar('bufanda')}><Roco pose="contenta" tamano={150} /></Tocable>
          <div className="tesoro-flores">
            {flores.map((f, i) => <span key={f} className="tesoro-flor" style={{ animationDelay: `${i * 0.05}s` }}><Dibujo id="flor" tamano={58} /></span>)}
            {flores.length === 0 && <span className="tesoro-semilla" aria-hidden />}
          </div>
        </div>
      </div>
    </Escena>
  )
}

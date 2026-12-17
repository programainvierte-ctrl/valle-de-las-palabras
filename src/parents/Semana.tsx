import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from '../data/db'
import type { Ajustes } from '../data/modelo'
import { patrones } from '../data/estadisticas'
import { LECCIONES } from '../content/lecciones'
import { SIN_CULPA } from '../content/mayores'

const DIA = 86400000
const hace = (n: number) => hoy(new Date(Date.now() - n * DIA))

/** Insignias discretas, resumen de la semana y «sin culpa» para los adultos (§11.2). */
export function Semana({ ajustes }: { ajustes: Ajustes }) {
  const datos = useLiveQuery(async () => ({
    sr: await db.severidad.toArray(),
    te: await db.tiemposEspeciales.toArray(),
    ses: await db.sesiones.toArray(),
    lec: await db.lecciones.toArray(),
  }), [])
  if (!datos) return null
  const { sr, te, ses, lec } = datos
  if (!sr.length && !te.length && !ses.length) return null

  const semana = hace(6)
  const teSemana = te.filter((t) => t.fecha >= semana)
  const sesSemana = ses.filter((s) => s.inicio.slice(0, 10) >= semana)
  const srSemana = sr.filter((r) => r.fecha >= semana)
  const parado = !teSemana.length && !sesSemana.length && !srSemana.length

  // Insignias: se ganan una vez y no se pierden.
  const fechasSR = new Set(sr.map((r) => r.fecha))
  let racha7 = false
  for (const r of sr) { let ok = true; for (let i = 0; i < 7 && ok; i++) ok = fechasSR.has(hoy(new Date(new Date(r.fecha + 'T12:00:00').getTime() - i * DIA))); if (ok) { racha7 = true; break } }
  const porSemana = new Map<string, number>()
  for (const t of te) { const d = new Date(t.fecha + 'T12:00:00'); const l = hoy(new Date(d.getTime() - ((d.getDay() + 6) % 7) * DIA)); porSemana.set(`${l}|${t.adulto}`, (porSemana.get(`${l}|${t.adulto}`) ?? 0) + 1) }
  const metaTE = ajustes.adultos.some((a) => [...porSemana.entries()].some(([k, n]) => k.endsWith('|' + a.id) && n >= a.metaSemanal))
  const insignias = [
    racha7 && '7 días anotando',
    te.length > 0 && 'Primer Tiempo Especial',
    metaTE && 'Primera semana de Tiempo Especial completa',
    lec.some((l) => l.id === 'despacio-tu') && 'He probado las pausas',
    lec.length >= 8 && 'Media escuela leída',
  ].filter(Boolean) as string[]

  const domingo = new Date().getDay() === 0 || new Date().getDay() === 1
  const pat = patrones(sr.filter((r) => r.fecha >= hace(27)), (r) => r.etiquetas)
  const leidas = new Set(lec.map((l) => l.id))
  const proxima = LECCIONES.find((l) => !leidas.has(l.id))

  return (
    <>
      {parado && <p className="m-aviso">{SIN_CULPA}</p>}
      {domingo && !parado && (
        <div className="m-tarjeta">
          <h3>Resumen de la semana</h3>
          <ul className="m-lista">
            <li>Lo que ha ido bien: {teSemana.length} {teSemana.length === 1 ? 'Tiempo Especial' : 'Tiempos Especiales'}, {sesSemana.length} {sesSemana.length === 1 ? 'sesión' : 'sesiones'} en el valle y {srSemana.length} de 7 días anotados.</li>
            {pat[0] && <li>Una observación: los días con «{pat[0].categoria}» la media fue {pat[0].media.toLocaleString('es-ES', { maximumFractionDigits: 1 })}. Es un dato para mirar, no una conclusión.</li>}
            {proxima && <li>Propuesta para esta semana: leed la lección «{proxima.titulo}».</li>}
          </ul>
        </div>
      )}
      {insignias.length > 0 && (
        <div className="m-tarjeta">
          <h3>Vuestras insignias</h3>
          <div className="m-fila">{insignias.map((t) => <span key={t} className="m-insignia">✿ {t}</span>)}</div>
        </div>
      )}
    </>
  )
}

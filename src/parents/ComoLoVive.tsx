import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../data/db'
import type { Ajustes } from '../data/modelo'
import { lunes } from './SemanaTE'

const PREGUNTAS: [('fuerza' | 'evita' | 'frustracion'), string][] = [
  ['fuerza', '¿Hace fuerza o se tensa al hablar?'],
  ['evita', '¿Evita hablar o cambia palabras?'],
  ['frustracion', '¿Se frustra o se enfada con su habla?'],
]

/** Revisión semanal «cómo lo vive ella» (§10.4). */
export function ComoLoVive() {
  const semana = lunes()
  const rev = useLiveQuery(() => db.revisiones.get(semana), [semana])
  const anteriores = useLiveQuery(() => db.revisiones.orderBy('semana').reverse().limit(8).toArray(), []) ?? []
  const responder = (k: 'fuerza' | 'evita' | 'frustracion', v: boolean) => db.revisiones.put({ ...(rev ?? { semana }), [k]: v })
  const algunSi = rev && PREGUNTAS.some(([k]) => rev[k])
  return (
    <div className="m-tarjeta">
      <h3>Cómo lo vive ella · esta semana</h3>
      {PREGUNTAS.map(([k, t]) => (
        <div key={k} className="m-fila m-entre te-fila">
          <span>{t}</span>
          <div className="m-fila">
            <button className={`m-chip ${rev?.[k] === false ? 'sel' : ''}`} onClick={() => responder(k, false)}>No</button>
            <button className={`m-chip ${rev?.[k] === true ? 'sel' : ''}`} onClick={() => responder(k, true)}>Sí</button>
          </div>
        </div>
      ))}
      {algunSi && <p className="m-aviso">Os sugerimos comentarlo con la logopeda. No es motivo de alarma: es información útil para la consulta.</p>}
      {anteriores.filter((r) => r.semana !== semana && PREGUNTAS.some(([k]) => r[k] !== undefined)).length > 0 && (
        <p className="m-ayuda">Semanas anteriores: {anteriores.filter((r) => r.semana !== semana && PREGUNTAS.some(([k]) => r[k] !== undefined)).map((r) => `${r.semana}: ${PREGUNTAS.filter(([k]) => r[k]).length ? PREGUNTAS.filter(([k]) => r[k]).map(([, t]) => t.replace(/[¿?]/g, '').toLowerCase()).join(', ') : 'ninguna señal'}`).join(' · ')}</p>
      )}
    </div>
  )
}

/** Constancia: Tiempos Especiales por adulto y sesiones de juego, últimas 4 semanas. */
export function Constancia({ ajustes }: { ajustes: Ajustes }) {
  const desde = new Date(Date.now() - 28 * 86400000).toISOString().slice(0, 10)
  const tes = useLiveQuery(() => db.tiemposEspeciales.where('fecha').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const ses = useLiveQuery(() => db.sesiones.where('inicio').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const regs = useLiveQuery(() => db.severidad.where('fecha').aboveOrEqual(desde).count(), [desde]) ?? 0
  return (
    <div className="m-tarjeta">
      <h3>Constancia · últimas 4 semanas</h3>
      <ul className="m-lista">
        {ajustes.adultos.map((a) => <li key={a.id}>{a.avatar} {a.nombre}: {tes.filter((t) => t.adulto === a.id).length} Tiempos Especiales</li>)}
        <li>Sesiones de juego en el valle: {ses.length}</li>
        <li>Días con registro: {regs} de 28</li>
      </ul>
    </div>
  )
}

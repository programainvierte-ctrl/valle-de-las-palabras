import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from '../data/db'
import type { Ajustes } from '../data/modelo'
import { RegistroSR } from './RegistroSR'
import { textoObjetivo } from '../content/objetivos'
import { lunes } from './SemanaTE'
import { Semana } from './Semana'

export function Hoy({ ajustes }: { ajustes: Ajustes }) {
  const fecha = hoy()
  const frases = useLiveQuery(() => db.frases.where('fecha').equals(fecha).toArray(), [fecha]) ?? []
  const [texto, setTexto] = useState('')
  const anadir = async () => {
    if (!texto.trim()) return
    await db.frases.add({ fecha, texto: texto.trim() })
    setTexto('')
  }
  const tesHoy = useLiveQuery(() => db.tiemposEspeciales.where('fecha').equals(fecha).toArray(), [fecha]) ?? []
  const sesHoy = useLiveQuery(() => db.sesiones.where('inicio').startsWith(fecha).toArray(), [fecha]) ?? []
  const tesSemana = useLiveQuery(() => db.tiemposEspeciales.where('fecha').aboveOrEqual(lunes()).toArray(), []) ?? []
  return (
    <>
      <Semana ajustes={ajustes} />
      <div className="m-tarjeta">
        <h3>Plan de hoy</h3>
        <ul className="m-lista">
          {ajustes.adultos.map((a) => (
            <li key={a.id}>{a.avatar} Tiempo Especial de {a.nombre}: {tesHoy.some((t) => t.adulto === a.id) ? 'hecho' : 'pendiente'}
              {' '}({tesSemana.filter((t) => t.adulto === a.id).length} de {a.metaSemanal} esta semana){a.objetivos[0] ? ` · Objetivo: ${textoObjetivo(a.objetivos[0])}` : ''}</li>
          ))}
          <li>Sesión de juego en el valle: {sesHoy.length ? 'hecha' : 'pendiente'}</li>
          {ajustes.enfoque.tipo === 'indirecto' && ajustes.enfoque.activadoEl && ((ajustes.enfoque.parametros?.objetivosLogopeda as string[] | undefined) ?? []).map((o) => <li key={o}>Objetivo de la logopeda: {o}</li>)}
        </ul>
      </div>
      <RegistroSR adultos={ajustes.adultos} conLogopeda={ajustes.enfoque.tipo !== 'base'} />
      <div className="m-tarjeta">
        <h3>Frases bonitas de hoy</h3>
        <p className="m-ayuda">Apunta algo que haya dicho, por lo que dijo y no por cómo lo dijo.</p>
        <ul className="m-lista">{frases.map((f) => <li key={f.id}>«{f.texto}»</li>)}</ul>
        <div className="m-fila">
          <input className="m-input-flex" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Hoy ha dicho…"
            onKeyDown={(e) => e.key === 'Enter' && anadir()} />
          <button className="m-boton" onClick={anadir}>Guardar</button>
        </div>
      </div>
    </>
  )
}

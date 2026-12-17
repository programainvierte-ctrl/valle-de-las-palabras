import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from '../data/db'
import { patrones, porDiaSemana, porEtiqueta, tendencia } from '../data/estadisticas'
import type { Ajustes, Severidad } from '../data/modelo'
import { CONTEXTO_MESES, LECTURA_TENDENCIA, NOTA_TENDENCIA, RECOMENDACION_LOGOPEDA } from '../content/mayores'
import { GraficoSR } from './GraficoSR'
import { ComoLoVive, Constancia } from './ComoLoVive'

const VISTAS: [string, number | null][] = [['2 semanas', 14], ['3 meses', 91], ['Todo', null]]

export function mesesDesde(inicio?: string, ahora = new Date()): number | null {
  if (!inicio) return null
  const [a, m] = inicio.split('-').map(Number)
  return (ahora.getFullYear() - a) * 12 + (ahora.getMonth() + 1 - m)
}

export function Evolucion({ ajustes, regs }: { ajustes: Ajustes; regs: Severidad[] }) {
  const [vista, setVista] = useState<number | null>(14)
  const eventos = useLiveQuery(() => db.eventos.orderBy('fecha').toArray(), []) ?? []
  const [evento, setEvento] = useState('')
  const meses = mesesDesde(ajustes.nina.inicio)
  const nombreAdulto = (id?: string) => ajustes.adultos.find((a) => a.id === id)?.nombre ?? 'Sin indicar'
  const grupos = [
    { titulo: 'Según las etiquetas', datos: patrones(regs, porEtiqueta) },
    { titulo: 'Según el día de la semana', datos: patrones(regs, porDiaSemana) },
    { titulo: 'Según quién valora', datos: patrones(regs, (r) => [nombreAdulto(r.quienValora)]) },
  ]
  const media = regs.length ? regs.reduce((s, r) => s + r.tipico, 0) / regs.length : 0

  return (
    <>
      <div className="m-tarjeta">
        <div className="m-fila m-entre">
          <h3>Cómo va su habla</h3>
          <div className="m-fila">
            {VISTAS.map(([n, d]) => <button key={n} className={`m-chip ${vista === d ? 'sel' : ''}`} onClick={() => setVista(d)}>{n}</button>)}
          </div>
        </div>
        <GraficoSR regs={regs} eventos={eventos} dias={vista} />
        <p className="m-leyenda"><span className="punto" /> cada día anotado · <span className="linea" /> media de 7 días · 0 = sin tartamudeo, 10 = extremadamente grave</p>
        <p><strong>{LECTURA_TENDENCIA[tendencia(regs)]}</strong> {NOTA_TENDENCIA}</p>
        <div className="m-fila">
          <input className="m-input-flex" value={evento} onChange={(e) => setEvento(e.target.value)} placeholder="Marcar un acontecimiento de hoy (guardería, vacaciones, enfermedad…)" />
          <button className="m-boton-sec" onClick={async () => { if (evento.trim()) { await db.eventos.add({ fecha: hoy(), texto: evento.trim() }); setEvento('') } }}>Marcar</button>
        </div>
      </div>
      {meses !== null && (
        <div className="m-tarjeta">
          <h3>{meses <= 0 ? 'Empezó a tartamudear este mes' : `Hace ${meses} ${meses === 1 ? 'mes' : 'meses'} que empezó a tartamudear`}</h3>
          <p>{CONTEXTO_MESES}</p>
          <p className="m-ayuda">{RECOMENDACION_LOGOPEDA}</p>
        </div>
      )}
      <ComoLoVive />
      <Constancia ajustes={ajustes} />
      <div className="m-tarjeta">
        <h3>Patrones</h3>
        <p className="m-ayuda">Solo aparecen cuando hay al menos 10 días en una categoría. «Suele coincidir con» no quiere decir «es la causa».</p>
        {grupos.every((g) => !g.datos.length) && <p>Todavía no hay suficientes días anotados.</p>}
        {grupos.filter((g) => g.datos.length).map((g) => (
          <div key={g.titulo}>
            <h4>{g.titulo}</h4>
            <ul className="m-lista">
              {g.datos.map((p) => (
                <li key={p.categoria}>
                  «{p.categoria}» suele coincidir con un registro {p.media > media + 0.5 ? 'algo más alto' : p.media < media - 0.5 ? 'algo más bajo' : 'parecido'} que la media
                  ({p.media.toFixed(1)} frente a {media.toFixed(1)}, {p.dias} días).
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  )
}

import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { OBJETIVOS } from '../content/objetivos'
import { db, guardarAjustes, hoy } from '../data/db'
import type { Adulto, Ajustes } from '../data/modelo'

export function lunes(d = new Date()): string {
  const x = new Date(d); const dia = (x.getDay() + 6) % 7
  x.setDate(x.getDate() - dia)
  return hoy(x)
}

/** Pestaña Tiempo Especial: objetivos y meta semanal de cada adulto, y la semana en curso. */
export function SemanaTE({ ajustes, alEmpezar }: { ajustes: Ajustes; alEmpezar: () => void }) {
  const desde = lunes()
  const tes = useLiveQuery(() => db.tiemposEspeciales.where('fecha').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const cambiar = (id: string, c: Partial<Adulto>) => guardarAjustes({ adultos: ajustes.adultos.map((a) => (a.id === id ? { ...a, ...c } : a)) })
  const rev = useLiveQuery(() => db.revisiones.get(desde), [desde])
  const [aprendido, setAprendido] = useState<string | null>(null)

  return (
    <>
      <div className="m-tarjeta">
        <div className="m-fila m-entre"><h3>Esta semana</h3><button className="m-boton" onClick={alEmpezar}>Empezar un Tiempo Especial</button></div>
        {ajustes.adultos.map((a) => {
          const hechos = tes.filter((t) => t.adulto === a.id)
          return (
            <div key={a.id} className="te-fila">
              <strong>{a.avatar} {a.nombre}</strong>
              <span className="te-puntos">{[...Array(Math.max(a.metaSemanal, hechos.length))].map((_, i) => <span key={i} className={i < hechos.length ? 'on' : ''} />)}</span>
              <span className="m-ayuda">{hechos.length} de {a.metaSemanal}</span>
            </div>
          )
        })}
        <p className="m-ayuda">Si una semana no sale, no pasa nada. Volvemos cuando queráis.</p>
        <label className="m-campo">Esta semana he aprendido que…
          <textarea rows={2} value={aprendido ?? rev?.aprendido ?? ''} onChange={(e) => { setAprendido(e.target.value); void db.revisiones.put({ ...(rev ?? { semana: desde }), aprendido: e.target.value }) }} />
        </label>
      </div>
      {ajustes.adultos.map((a) => (
        <div key={a.id} className="m-tarjeta">
          <h3>{a.avatar} Objetivos de {a.nombre}</h3>
          <p className="m-ayuda">De uno en uno, y como mucho tres a la vez. El primero es el que verás en la franja y antes de cada Tiempo Especial.</p>
          <div className="m-fila">
            {OBJETIVOS.map((o) => {
              const activo = a.objetivos.includes(o.id)
              return (
                <button key={o.id} className={`m-chip ${activo ? 'sel' : ''}`} disabled={!activo && a.objetivos.length >= 3}
                  onClick={() => cambiar(a.id, { objetivos: activo ? a.objetivos.filter((x) => x !== o.id) : [...a.objetivos, o.id] })}>{o.texto}</button>
              )
            })}
          </div>
          <div className="m-opciones"><span>Meta semanal de Tiempos Especiales</span>
            <div className="m-fila">{([3, 4, 5] as const).map((n) => <button key={n} className={`m-chip ${a.metaSemanal === n ? 'sel' : ''}`} onClick={() => cambiar(a.id, { metaSemanal: n })}>{n}</button>)}</div>
          </div>
        </div>
      ))}
      <Historial ajustes={ajustes} />
    </>
  )
}

function Historial({ ajustes }: { ajustes: Ajustes }) {
  const tes = useLiveQuery(() => db.tiemposEspeciales.orderBy('fecha').reverse().limit(20).toArray(), []) ?? []
  if (!tes.length) return null
  const nombre = (id: string) => ajustes.adultos.find((a) => a.id === id)?.nombre ?? ''
  const dif = { facil: 'fácil', regular: 'regular', dificil: 'difícil' }
  return (
    <div className="m-tarjeta">
      <h3>Últimos Tiempos Especiales</h3>
      <ul className="m-lista">
        {tes.map((t) => <li key={t.id}>{t.fecha} · {nombre(t.adulto)} · {t.duracionMin} min{t.juego ? ` · ${t.juego}` : ''}{t.dificultad ? ` · objetivo ${dif[t.dificultad]}` : ''}{t.nota ? ` · ${t.nota}` : ''}</li>)}
      </ul>
    </div>
  )
}

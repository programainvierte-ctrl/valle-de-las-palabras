import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { HOJA_CUIDADORES, LECCIONES } from '../content/lecciones'
import { db } from '../data/db'
import { compartirTexto } from '../data/compartir'

/** Dieciséis lecciones cortas, con ejemplo y «prueba hoy», y la hoja para abuelos y guardería. */
export function Aprende() {
  const leidas = useLiveQuery(() => db.lecciones.toArray(), []) ?? []
  const [abierta, setAbierta] = useState<string | null>(null)
  const l = LECCIONES.find((x) => x.id === abierta)
  if (abierta === 'hoja') return <Hoja alVolver={() => setAbierta(null)} />
  if (l)
    return (
      <article className="m-tarjeta leccion">
        <button className="m-enlace" onClick={() => setAbierta(null)}>← Todas las lecciones</button>
        <h2>{l.titulo}</h2>
        {l.texto.map((p) => <p key={p}>{p}</p>)}
        <p className="m-aviso"><strong>Ejemplo.</strong> {l.ejemplo}</p>
        <p className="m-aviso"><strong>Prueba hoy.</strong> {l.pruebaHoy}</p>
      </article>
    )
  const siguiente = LECCIONES.find((x) => !leidas.some((r) => r.id === x.id))
  return (
    <>
      {siguiente && (
        <div className="m-tarjeta"><h3>Lección de la semana</h3>
          <button className="m-opcion" onClick={() => { void db.lecciones.put({ id: siguiente.id, leidaEl: new Date().toISOString() }); setAbierta(siguiente.id) }}>
            <strong>{siguiente.titulo}</strong><span>2–3 minutos de lectura</span>
          </button>
        </div>
      )}
      <div className="m-tarjeta">
        <h3>Todas las lecciones</h3>
        {LECCIONES.map((x, i) => (
          <button key={x.id} className="m-opcion" onClick={() => { void db.lecciones.put({ id: x.id, leidaEl: new Date().toISOString() }); setAbierta(x.id) }}>
            <strong>{i + 1}. {x.titulo}</strong>{leidas.some((r) => r.id === x.id) && <span>Leída</span>}
          </button>
        ))}
        <button className="m-opcion" onClick={() => setAbierta('hoja')}><strong>Hoja para abuelos y guardería</strong><span>Una página para compartir o imprimir</span></button>
      </div>
    </>
  )
}

function Hoja({ alVolver }: { alVolver: () => void }) {
  const h = HOJA_CUIDADORES
  const texto = `${h.titulo}\n\n${h.intro}\n\nLo que ayuda:\n${h.ayuda.map((x) => '• ' + x).join('\n')}\n\nLo que no ayuda:\n${h.noAyuda.map((x) => '• ' + x).join('\n')}`
  return (
    <article className="m-tarjeta imprimible">
      <div className="m-fila no-imprimir">
        <button className="m-enlace" onClick={alVolver}>← Volver</button>
        <button className="m-boton-sec" onClick={() => window.print()}>Imprimir o guardar en PDF</button>
        <button className="m-boton-sec" onClick={() => compartirTexto(texto, 'como-ayudarla.txt')}>Compartir</button>
      </div>
      <h2>{h.titulo}</h2>
      <p>{h.intro}</p>
      <div className="hoja-columnas">
        <div><h3>Lo que ayuda</h3><ul>{h.ayuda.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h3>Lo que no ayuda</h3><ul>{h.noAyuda.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
    </article>
  )
}

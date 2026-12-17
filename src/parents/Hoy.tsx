import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, hoy } from '../data/db'
import type { Ajustes } from '../data/modelo'
import { RegistroSR } from './RegistroSR'

export function Hoy({ ajustes }: { ajustes: Ajustes }) {
  const fecha = hoy()
  const frases = useLiveQuery(() => db.frases.where('fecha').equals(fecha).toArray(), [fecha]) ?? []
  const [texto, setTexto] = useState('')
  const anadir = async () => {
    if (!texto.trim()) return
    await db.frases.add({ fecha, texto: texto.trim() })
    setTexto('')
  }
  return (
    <>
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

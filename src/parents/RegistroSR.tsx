import { useEffect, useState } from 'react'
import { db, hoy } from '../data/db'
import { ETIQUETAS_SR, type Adulto, type Severidad } from '../data/modelo'
import { ANCLAS_SR, AYUDA_SR } from '../content/mayores'

/** Registro del día en un toque; lo demás es opcional. */
export function RegistroSR({ fecha = hoy(), adultos, conLogopeda }: { fecha?: string; adultos: Adulto[]; conLogopeda: boolean }) {
  const [r, setR] = useState<Severidad | null>(null)
  const [mas, setMas] = useState(false)
  useEffect(() => { void db.severidad.get(fecha).then((x) => setR(x ?? null)) }, [fecha])

  const guardar = async (c: Partial<Severidad>) => {
    const nuevo: Severidad = { fecha, tipico: 0, etiquetas: [], ...(r ?? {}), ...c }
    setR(nuevo)
    await db.severidad.put(nuevo)
  }
  const valor = r?.tipico

  return (
    <div className="m-tarjeta">
      <h3>¿Cómo ha hablado hoy?</h3>
      <p className="m-ayuda">{AYUDA_SR}</p>
      <div className="m-escala" role="radiogroup" aria-label="Severidad de 0 a 10">
        {[...Array(11)].map((_, n) => (
          <button key={n} role="radio" aria-checked={valor === n} className={`m-punto ${valor === n ? 'sel' : ''}`} onClick={() => guardar({ tipico: n })}>{n}</button>
        ))}
      </div>
      <div className="m-anclas"><span>0 · {ANCLAS_SR[0]} · 1 · {ANCLAS_SR[1]}</span><span>10 · {ANCLAS_SR[10]}</span></div>
      {valor !== undefined && <p className="m-ok">Anotado. Gracias.</p>}
      <button className="m-enlace" onClick={() => setMas(!mas)}>{mas ? 'Ocultar detalles' : 'Añadir detalles (opcional)'}</button>
      {mas && r && (
        <div className="m-detalles">
          <Mini titulo="Mejor momento" valor={r.mejor} alElegir={(v) => guardar({ mejor: v })} />
          <Mini titulo="Peor momento" valor={r.peor} alElegir={(v) => guardar({ peor: v })} />
          <div className="m-fila">
            {ETIQUETAS_SR.map((e) => (
              <button key={e} className={`m-chip ${r.etiquetas.includes(e) ? 'sel' : ''}`}
                onClick={() => guardar({ etiquetas: r.etiquetas.includes(e) ? r.etiquetas.filter((x) => x !== e) : [...r.etiquetas, e] })}>{e}</button>
            ))}
          </div>
          <label className="m-campo">Con quién ha estado
            <input value={r.conQuien ?? ''} onChange={(e) => guardar({ conQuien: e.target.value })} />
          </label>
          <label className="m-campo">Nota
            <textarea rows={2} value={r.nota ?? ''} onChange={(e) => guardar({ nota: e.target.value })} />
          </label>
          {adultos.length > 0 && (
            <div className="m-fila"><span>Quién valora:</span>
              {adultos.map((a) => (
                <button key={a.id} className={`m-chip ${r.quienValora === a.id ? 'sel' : ''}`} onClick={() => guardar({ quienValora: a.id })}>{a.avatar} {a.nombre}</button>
              ))}
            </div>
          )}
          {conLogopeda && <Mini titulo="SR de la logopeda en consulta" valor={r.srLogopeda} alElegir={(v) => guardar({ srLogopeda: v })} />}
        </div>
      )}
    </div>
  )
}

function Mini({ titulo, valor, alElegir }: { titulo: string; valor?: number; alElegir: (v: number) => void }) {
  return (
    <div className="m-opciones"><span>{titulo}</span>
      <div className="m-escala pequena">
        {[...Array(11)].map((_, n) => <button key={n} className={`m-punto ${valor === n ? 'sel' : ''}`} onClick={() => alElegir(n)}>{n}</button>)}
      </div>
    </div>
  )
}

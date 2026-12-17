import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, guardarAjustes, hoy } from '../data/db'
import type { Ajustes, Severidad } from '../data/modelo'
import { contar, criteriosFase2, resumenFeedback } from '../data/logopeda'
import { INDICADO, INDIRECTO, LIDCOMBE, PARA_LOGOPEDA, WESTMEAD } from '../content/logopeda'
import { ENFOQUES } from '../content/mayores'
import { sumarPractica } from '../games/compas/Compas'
import { compartirTexto } from '../data/compartir'
import { Interruptor } from './AjustesPantalla'

const CLAVE_AVISO = 'valle-ultimo-aviso'

/** Pestaña «Logopeda»: la nota para la logopeda y, si está activado, las herramientas de su enfoque (§10.6). */
export function ConLogopeda({ ajustes, regs }: { ajustes: Ajustes; regs: Severidad[] }) {
  const e = ajustes.enfoque
  const activo = e.tipo !== 'base' && !!e.activadoEl
  const p = e.parametros ?? {}
  const int = ajustes.interruptores
  const param = (k: string, v: unknown) => guardarAjustes({ enfoque: { ...e, parametros: { ...p, [k]: v } } })
  return (
    <>
      {!activo && (
        <div className="m-tarjeta">
          <h3>Herramientas con logopeda</h3>
          <p>Ahora estáis en el enfoque base, que es seguro sin logopeda. Si vuestra logopeda os ha pedido algo concreto (por ejemplo, jugar con una marioneta que se atasca a propósito, o hablar a compás), id a Ajustes → Familia, enfoque y tiempos → Cambiar, elegid el enfoque «con logopeda» que más se parezca a lo que hacéis con ella (si no sabéis cuál, «Indirecto con logopeda») y marcad la casilla de confirmación. Después volved a esta pestaña: aquí aparecerán los interruptores para encender cada cosa por separado.</p>
        </div>
      )}
      {activo && <p className="m-aviso">{ENFOQUES[e.tipo].nombre} · activado el {fechaLarga(e.activadoEl)}</p>}
      {activo && (
        <div className="m-tarjeta">
          <h3>{INDICADO.titulo}</h3>
          <p className="m-ayuda">{INDICADO.ayuda}</p>
          <Interruptor texto={INDICADO.saltitos} valor={int.saltitos} alCambiar={(v) => guardarAjustes({ interruptores: { ...int, saltitos: v } })} />
          {e.tipo !== 'westmead' && <Interruptor texto={INDICADO.compas} valor={!!int.compas} alCambiar={(v) => guardarAjustes({ interruptores: { ...int, compas: v } })} />}
          {e.tipo !== 'westmead' && <p className="m-ayuda">{INDICADO.compasDuda}</p>}
        </div>
      )}
      {activo && e.tipo === 'lidcombe' && <Lidcombe ajustes={ajustes} regs={regs} param={param} />}
      {activo && e.tipo === 'indirecto' && <Indirecto ajustes={ajustes} param={param} />}
      {activo && (e.tipo === 'westmead' || int.compas) && <Westmead p={p} param={param} />}
      <div className="m-tarjeta hoja-logopeda">
        <h3>{PARA_LOGOPEDA.titulo}</h3>
        {PARA_LOGOPEDA.parrafos.map((t) => <p key={t}>{t}</p>)}
        <div className="m-fila no-imprimir">
          <button className="m-boton" onClick={() => window.print()}>Guardar en PDF o imprimir</button>
          <button className="m-boton-sec" onClick={() => compartirTexto([PARA_LOGOPEDA.titulo, ...PARA_LOGOPEDA.parrafos].join('\n\n'), 'nota-para-la-logopeda.txt')}>Enviar como texto</button>
        </div>
      </div>
    </>
  )
}

/** Admite tanto «AAAA-MM-DD» como una fecha completa. */
function fechaLarga(f?: string): string {
  const d = new Date(f && f.length <= 10 ? f + 'T12:00:00' : f ?? '')
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('es-ES')
}

type Param = (k: string, v: unknown) => Promise<unknown>

function Lidcombe({ ajustes, regs, param }: { ajustes: Ajustes; regs: Severidad[]; param: Param }) {
  const p = ajustes.enfoque.parametros ?? {}
  const vocab = (p.vocabulario as Record<string, string> | undefined) ?? { suave: 'suave', saltitos: 'a saltitos', atascada: 'atascada' }
  const objetivo = Number(p.objetivoNaturales ?? 4)
  const tart = ajustes.interruptores.feedbackTartamudeo
  const hoyCs = useLiveQuery(() => db.feedback.where('fecha').equals(hoy()).toArray(), []) ?? []
  const r = resumenFeedback(hoyCs)
  const c = criteriosFase2(regs)
  const [giro, setGiro] = useState(0)
  const [noGusto, setNoGusto] = useState(false)
  // Las frases usan las palabras que la familia ha acordado con la logopeda.
  const una = (xs: string[]) => xs[giro % xs.length].replace(/a saltitos/g, vocab.saltitos || 'a saltitos').replace(/atascado/g, vocab.atascada || 'atascado').replace(/suave/gi, (m) => (vocab.suave ? (m[0] === 'S' ? vocab.suave.charAt(0).toUpperCase() + vocab.suave.slice(1) : vocab.suave) : m))
  return (
    <>
      <div className="m-tarjeta">
        <h3>Sesión de práctica</h3>
        <p>{LIDCOMBE.intro}</p>
        <ul className="m-lista">{LIDCOMBE.practica.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="m-opciones"><span>Nivel de la escalera que fija la logopeda</span>
          <div className="m-fila">{[0, 1, 2, 3, 4, 5].map((n) => <button key={n} className={`m-chip ${ajustes.nivel === n ? 'sel' : ''}`} onClick={() => guardarAjustes({ nivel: n })}>N{n}</button>)}</div>
        </div>
      </div>
      <div className="m-tarjeta">
        <h3>Vocabulario de la familia</h3>
        <p className="m-ayuda">Las palabras acordadas con la logopeda.</p>
        <div className="m-rejilla">
          {([['suave', 'Habla sin tartamudeo'], ['saltitos', 'Tartamudeo con repeticiones'], ['atascada', 'Bloqueos']] as const).map(([k, t]) => (
            <label key={k} className="m-campo">{t}<input value={vocab[k]} onChange={(ev) => param('vocabulario', { ...vocab, [k]: ev.target.value })} /></label>
          ))}
        </div>
      </div>
      <div className="m-tarjeta">
        <h3>Banco de frases</h3>
        <ul className="m-lista">
          <li><strong>Elogiar:</strong> {una(LIDCOMBE.frasesSuave.elogiar)}</li>
          <li><strong>Preguntar:</strong> {una(LIDCOMBE.frasesSuave.preguntar)}</li>
          <li><strong>Reconocer:</strong> {una(LIDCOMBE.frasesSuave.reconocer)}</li>
          {tart && <li><strong>Reconocer un atasco:</strong> {una(LIDCOMBE.frasesTartamudeo.reconocer)}</li>}
          {tart && <li><strong>Pedir que lo diga suave:</strong> {una(LIDCOMBE.frasesTartamudeo.autocorreccion)}</li>}
        </ul>
        <button className="m-boton-sec" onClick={() => setGiro(giro + 1)}>Otras frases</button>
        <Interruptor texto="La logopeda ha activado el feedback de tartamudeo" valor={tart} alCambiar={(v) => guardarAjustes({ interruptores: { ...ajustes.interruptores, feedbackTartamudeo: v } })} />
      </div>
      <div className="m-tarjeta">
        <h3>Hoy</h3>
        <p>{LIDCOMBE.naturales} Objetivo: {objetivo} al día · Llevamos {r.naturales}.</p>
        <div className="m-fila">
          <button className="m-boton" onClick={() => contar('elogio', 'natural')}>+ Elogio</button>
          <button className="m-boton-sec" onClick={() => contar('pregunta', 'natural')}>+ Pregunta</button>
          <button className="m-boton-sec" onClick={() => contar('reconocer', 'natural')}>+ Reconocer</button>
          {tart && <button className="m-boton-sec" onClick={() => contar('reconocer-tart', 'natural')}>+ Atasco reconocido</button>}
          {tart && <button className="m-boton-sec" onClick={() => contar('autocorreccion', 'natural')}>+ Lo dijo suave</button>}
          <button className="m-boton-sec" onClick={async () => { await contar('no-gusto', 'natural'); setNoGusto(true) }}>No le ha gustado</button>
        </div>
        {noGusto && <p className="m-aviso">{LIDCOMBE.noGusto}</p>}
        <div className="m-opciones"><span>Objetivo diario de comentarios en conversación</span>
          <div className="m-fila">{[1, 2, 3, 4, 5, 6, 8, 10].map((n) => <button key={n} className={`m-chip ${objetivo === n ? 'sel' : ''}`} onClick={() => param('objetivoNaturales', n)}>{n}</button>)}</div>
        </div>
        <p><strong>Resumen de hoy (sesión y conversaciones):</strong> {r.suave} de habla suave · {r.tart} sobre atascos{r.proporcion !== null ? ` · ${Math.round(r.proporcion * 100)} % de habla suave` : ''}.</p>
        <p className="m-ayuda">{LIDCOMBE.recordatorioProporcion}</p>
      </div>
      <div className="m-tarjeta">
        <h3>Criterio de Fase 2</h3>
        <p>Últimos 7 días: {c.registrados} de 7 registrados · {c.todos01 ? 'todos entre 0 y 1' : 'alguno por encima de 1'} · {c.ceros} a 0.
          {' '}{c.cumple ? 'Se cumple el criterio orientativo.' : 'Aún no se cumple el criterio orientativo.'}</p>
        <p className="m-ayuda">{LIDCOMBE.criterios}</p>
      </div>
    </>
  )
}

function Indirecto({ ajustes, param }: { ajustes: Ajustes; param: Param }) {
  const p = ajustes.enfoque.parametros ?? {}
  const objetivos = (p.objetivosLogopeda as string[] | undefined) ?? []
  const [texto, setTexto] = useState(objetivos.join('\n'))
  const tarjetas = (p.tarjetas as Record<string, string> | undefined) ?? {}
  const te = Number(p.tiempoEspecialMin ?? 5)
  const int = ajustes.interruptores
  return (
    <>
      <div className="m-tarjeta">
        <h3>Objetivos de la logopeda</h3>
        <p className="m-ayuda">{INDIRECTO.objetivos} Uno por línea.</p>
        <textarea className="m-area" rows={4} value={texto} onChange={(ev) => setTexto(ev.target.value)}
          onBlur={() => param('objetivosLogopeda', texto.split('\n').map((t) => t.trim()).filter(Boolean).slice(0, 5))} />
      </div>
      <div className="m-tarjeta">
        <h3>Tiempo Especial</h3>
        <p className="m-ayuda">{INDIRECTO.te}</p>
        <div className="m-fila">{[5, 15].map((n) => <button key={n} className={`m-chip grande ${te === n ? 'sel' : ''}`} onClick={() => param('tiempoEspecialMin', n)}>{n} min</button>)}</div>
      </div>
      <div className="m-tarjeta">
        <h3>Lo que activa la logopeda</h3>
        <p className="m-ayuda">Todo esto viene apagado. Encendedlo solo si ella os lo indica.</p>
        <Interruptor texto={INDIRECTO.estrategias} valor={int.estrategiasNina} alCambiar={(v) => guardarAjustes({ interruptores: { ...int, estrategiasNina: v } })} />
        {int.estrategiasNina && (
          <div className="m-rejilla">
            {([['tortuga', 'Habla de tortuga'], ['autobus', 'Parada de autobús'], ['avion', 'Habla de avión']] as const).map(([k, t]) => (
              <label key={k} className="m-campo">{t}
                <textarea className="m-area" rows={3} value={tarjetas[k] ?? ''} placeholder="Texto y ejemplos de la logopeda" onChange={(ev) => param('tarjetas', { ...tarjetas, [k]: ev.target.value })} />
              </label>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function Westmead({ p, param }: { p: Record<string, unknown>; param: Param }) {
  const hoyP = useLiveQuery(() => db.practicas.get(hoy()), [])
  const escalon = Number(p.escalonCompas ?? 1)
  const objetivo = Number(p.objetivoPracticas ?? 5)
  const [ultimo, setUltimo] = useState(Number(localStorage.getItem(CLAVE_AVISO) ?? 0))
  const esperar = Date.now() - ultimo < 3600_000
  const aviso = async () => {
    if (esperar) return
    const f = hoy(); const prev = await db.practicas.get(f)
    await db.practicas.put({ fecha: f, practicas: prev?.practicas ?? 0, avisos: (prev?.avisos ?? 0) + 1 })
    const t = Date.now(); localStorage.setItem(CLAVE_AVISO, String(t)); setUltimo(t)
  }
  return (
    <>
      <div className="m-tarjeta">
        <h3>Bip habla a compás</h3>
        <p>{WESTMEAD.intro} El juego está en la Plaza.</p>
        <div className="m-opciones"><span>Escalón que ha abierto la logopeda</span>
          <div className="m-fila">{WESTMEAD.escalones.map((t, i) => <button key={t} className={`m-chip ${escalon === i + 1 ? 'sel' : ''}`} onClick={() => param('escalonCompas', i + 1)}>{i + 1} · {t}</button>)}</div>
        </div>
        <Interruptor texto="Pulso visual suave" valor={p.pulsoCompas !== false} alCambiar={(v) => param('pulsoCompas', v)} />
      </div>
      <div className="m-tarjeta">
        <h3>Prácticas de hoy: {hoyP?.practicas ?? 0} de {objetivo}</h3>
        <p className="m-ayuda">{WESTMEAD.practicas} Al terminar el juego de Bip se suma una sola; si practicáis sin la app, sumadla aquí.</p>
        <div className="m-fila">
          <button className="m-boton" onClick={() => sumarPractica()}>+ Una práctica</button>
          {[1, 2, 3, 4, 5, 6].map((n) => <button key={n} className={`m-chip ${objetivo === n ? 'sel' : ''}`} onClick={() => param('objetivoPracticas', n)}>{n}</button>)}
        </div>
      </div>
      <div className="m-tarjeta">
        <h3>Avisos de hoy: {hoyP?.avisos ?? 0}</h3>
        <p className="m-ayuda">{WESTMEAD.avisos}</p>
        <button className="m-boton-sec" disabled={esperar} onClick={aviso}>Anotar un aviso</button>
        {esperar && <p className="m-ayuda">{WESTMEAD.avisoEspera}</p>}
      </div>
    </>
  )
}

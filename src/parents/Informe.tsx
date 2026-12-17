import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { ENFOQUES } from '../content/mayores'
import { compartirArchivo, compartirTexto } from '../data/compartir'
import { db } from '../data/db'
import { patrones, porDiaSemana, porEtiqueta, tendencia } from '../data/estadisticas'
import type { Ajustes, Severidad } from '../data/modelo'
import { LECTURA_TENDENCIA } from '../content/mayores'
import { GraficoSR } from './GraficoSR'
import { mesesDesde } from './Evolucion'

const PERIODOS: [string, number][] = [['4 semanas', 28], ['3 meses', 91], ['6 meses', 182]]

/** Informe para la logopeda (§10.7): se genera en el iPad y se comparte con la hoja del sistema. */
export function Informe({ ajustes, regs }: { ajustes: Ajustes; regs: Severidad[] }) {
  const [dias, setDias] = useState(28)
  const [nombre, setNombre] = useState(ajustes.nina.nombre ? ajustes.nina.nombre[0] + '.' : '')
  const [edad, setEdad] = useState('')
  const [preguntas, setPreguntas] = useState('')
  const desde = new Date(Date.now() - (dias - 1) * 86400000).toISOString().slice(0, 10)
  const tes = useLiveQuery(() => db.tiemposEspeciales.where('fecha').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const ses = useLiveQuery(() => db.sesiones.where('inicio').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const revs = useLiveQuery(() => db.revisiones.where('semana').aboveOrEqual(desde).toArray(), [desde]) ?? []
  const eventos = useLiveQuery(() => db.eventos.toArray(), []) ?? []
  const periodo = regs.filter((r) => r.fecha >= desde)
  const media = periodo.length ? periodo.reduce((s, r) => s + r.tipico, 0) / periodo.length : null
  const pats = [...patrones(regs, porEtiqueta), ...patrones(regs, porDiaSemana)]
  const notas = periodo.filter((r) => r.nota).map((r) => `${r.fecha}: ${r.nota}`)

  const csv = () => {
    const cab = 'fecha,sr_tipico,sr_mejor,sr_peor,sr_logopeda,etiquetas,nota'
    const filas = periodo.map((r) => [r.fecha, r.tipico, r.mejor ?? '', r.peor ?? '', r.srLogopeda ?? '', `"${r.etiquetas.join('; ')}"`, `"${(r.nota ?? '').replace(/"/g, '""')}"`].join(','))
    return compartirArchivo(new File([[cab, ...filas].join('\n')], `registro-sr-${desde}.csv`, { type: 'text/csv' }))
  }

  const comoTexto = () => compartirTexto([
    'Informe para la logopeda · El Valle de las Palabras (herramienta de apoyo, no validada clínicamente)',
    `Periodo: últimos ${dias} días.`,
    nombre && `Niña: ${nombre}`, edad && `Edad: ${edad}`,
    ajustes.nina.inicio && `Inicio de la tartamudez: ${ajustes.nina.inicio}`,
    ajustes.nina.antecedentes && `Antecedentes: ${ajustes.nina.antecedentes}`,
    `Enfoque activo: ${ENFOQUES[ajustes.enfoque.tipo].nombre}`,
    `Registro de severidad (0 = sin tartamudeo, 10 = extremadamente grave): ${periodo.length} días anotados${media !== null ? `, media ${media.toFixed(1)}` : ''}. ${LECTURA_TENDENCIA[tendencia(regs)]}`,
    periodo.length > 0 && `Día a día: ${periodo.map((r) => `${r.fecha.slice(5)}: ${r.tipico}`).join(' · ')}`,
    `Constancia: ${tes.length} Tiempos Especiales y ${ses.length} sesiones de juego.`,
    notas.length > 0 && `Notas:\n${notas.join('\n')}`,
    preguntas && `Preguntas para la consulta:\n${preguntas}`,
  ].filter(Boolean).join('\n\n'), 'informe-logopeda.txt')

  return (
    <>
      <div className="m-tarjeta no-imprimir">
        <h3>Preparar el informe</h3>
        <div className="m-fila">{PERIODOS.map(([n, d]) => <button key={d} className={`m-chip ${dias === d ? 'sel' : ''}`} onClick={() => setDias(d)}>{n}</button>)}</div>
        <div className="m-rejilla">
          <label className="m-campo">Nombre o iniciales (opcional)<input value={nombre} onChange={(e) => setNombre(e.target.value)} /></label>
          <label className="m-campo">Edad<input value={edad} onChange={(e) => setEdad(e.target.value)} placeholder="3 años y 3 meses" /></label>
        </div>
        <label className="m-campo">Notas y preguntas para la consulta<textarea rows={3} value={preguntas} onChange={(e) => setPreguntas(e.target.value)} /></label>
        <div className="m-fila">
          <button className="m-boton" onClick={() => window.print()}>Guardar en PDF o imprimir</button>
          <button className="m-boton-sec" onClick={comoTexto}>Enviar como texto</button>
          <button className="m-boton-sec" onClick={csv}>Compartir los datos (CSV)</button>
        </div>
        <p className="m-ayuda">En el iPad: «Guardar en PDF o imprimir» → botón Compartir → Guardar en Archivos o enviar. Si ese botón no hace nada, usad «Enviar como texto». Nada sale del iPad hasta que lo compartís vosotros.</p>
      </div>

      <article className="m-tarjeta imprimible informe">
        <h2>Informe para la logopeda</h2>
        <p className="m-ayuda">Generado el {new Date().toLocaleDateString('es-ES')} con El Valle de las Palabras (herramienta de apoyo, no validada clínicamente). Periodo: últimos {dias} días.</p>
        <table className="informe-tabla"><tbody>
          {nombre && <tr><th>Niña</th><td>{nombre}</td></tr>}
          {edad && <tr><th>Edad</th><td>{edad}</td></tr>}
          {ajustes.nina.inicio && <tr><th>Inicio de la tartamudez</th><td>{ajustes.nina.inicio} (hace {mesesDesde(ajustes.nina.inicio)} meses)</td></tr>}
          {ajustes.nina.antecedentes && <tr><th>Antecedentes</th><td>{ajustes.nina.antecedentes}</td></tr>}
          <tr><th>Enfoque activo</th><td>{ENFOQUES[ajustes.enfoque.tipo].nombre}{ajustes.enfoque.activadoEl ? ` desde ${ajustes.enfoque.activadoEl.slice(0, 10)}` : ''}</td></tr>
          <tr><th>Registro de severidad (padres)</th><td>{periodo.length} días anotados{media !== null ? ` · media ${media.toFixed(1)} sobre 10` : ''} · {LECTURA_TENDENCIA[tendencia(regs)]}</td></tr>
          <tr><th>Constancia</th><td>{ajustes.adultos.map((a) => `${a.nombre}: ${tes.filter((t) => t.adulto === a.id).length} ${tes.filter((t) => t.adulto === a.id).length === 1 ? "Tiempo Especial" : "Tiempos Especiales"}`).join(' · ')} · {ses.length} sesiones de juego</td></tr>
        </tbody></table>
        <h3>Severidad diaria (0 = sin tartamudeo, 10 = extremadamente grave)</h3>
        <GraficoSR regs={regs} eventos={eventos} dias={dias} />
        {pats.length > 0 && (<><h3>Patrones (≥10 días por categoría)</h3><ul>{pats.map((p) => <li key={p.categoria}>{p.categoria}: media {p.media.toFixed(1)} ({p.dias} días)</li>)}</ul></>)}
        {revs.length > 0 && (<><h3>Cómo lo vive ella</h3><ul>{revs.map((r) => <li key={r.semana}>Semana del {r.semana}: tensión {r.fuerza ? 'sí' : 'no'} · evita {r.evita ? 'sí' : 'no'} · frustración {r.frustracion ? 'sí' : 'no'}</li>)}</ul></>)}
        {notas.length > 0 && (<><h3>Notas del registro</h3><ul>{notas.map((n) => <li key={n}>{n}</li>)}</ul></>)}
        {preguntas && (<><h3>Preguntas para la consulta</h3><p style={{ whiteSpace: 'pre-wrap' }}>{preguntas}</p></>)}
      </article>
    </>
  )
}

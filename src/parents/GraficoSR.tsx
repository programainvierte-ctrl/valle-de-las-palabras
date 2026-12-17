import { mediaMovil } from '../data/estadisticas'
import type { Evento, Severidad } from '../data/modelo'

/** Gráfico del SR diario con media móvil de 7 días y marcas de eventos. SVG propio. */
export function GraficoSR({ regs, eventos, dias, hasta = new Date() }: { regs: Severidad[]; eventos: Evento[]; dias: number | null; hasta?: Date }) {
  const W = 760, H = 260, M = { i: 36, d: 12, a: 14, b: 30 }
  const fin = new Date(hasta.toDateString()).getTime()
  const primeraFecha = regs.length ? new Date(regs[0].fecha + 'T00:00').getTime() : fin - 13 * 86400000
  const ini = dias ? fin - (dias - 1) * 86400000 : Math.min(primeraFecha, fin - 13 * 86400000)
  const t = (f: string) => new Date(f + 'T00:00').getTime()
  const v = regs.filter((r) => t(r.fecha) >= ini && t(r.fecha) <= fin)
  const x = (ms: number) => M.i + ((ms - ini) / Math.max(fin - ini, 1)) * (W - M.i - M.d)
  const y = (sr: number) => M.a + (1 - sr / 10) * (H - M.a - M.b)
  const media = mediaMovil(regs).filter((p) => t(p.fecha) >= ini && t(p.fecha) <= fin)
  const fmt = (ms: number) => new Date(ms).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="m-grafico" role="img"
      aria-label={`Severidad diaria${v.length ? `: ${v.length} días anotados` : ': sin datos en este periodo'}`}>
      {[0, 2, 4, 6, 8, 10].map((n) => (
        <g key={n}>
          <line x1={M.i} x2={W - M.d} y1={y(n)} y2={y(n)} stroke="#4a3b47" strokeOpacity={n === 0 ? 0.25 : 0.08} />
          <text x={M.i - 8} y={y(n) + 5} textAnchor="end" fontSize={13} fill="#7a6873">{n}</text>
        </g>
      ))}
      {eventos.filter((e) => t(e.fecha) >= ini && t(e.fecha) <= fin).map((e) => (
        <g key={e.id}>
          <line x1={x(t(e.fecha))} x2={x(t(e.fecha))} y1={M.a} y2={H - M.b} stroke="#c9b3e6" strokeWidth={2} strokeDasharray="4 4" />
          <text x={x(t(e.fecha)) + 4} y={M.a + 12} fontSize={12} fill="#7a6873">{e.texto}</text>
        </g>
      ))}
      {media.length > 1 && (
        <polyline fill="none" stroke="#d96f98" strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round"
          points={media.map((p) => `${x(t(p.fecha))},${y(p.media)}`).join(' ')} />
      )}
      {v.map((r) => <circle key={r.fecha} cx={x(t(r.fecha))} cy={y(r.tipico)} r={4.5} fill="#f4a6c0" stroke="#fff" strokeWidth={1.5} />)}
      <text x={M.i} y={H - 8} fontSize={13} fill="#7a6873">{fmt(ini)}</text>
      <text x={W - M.d} y={H - 8} fontSize={13} fill="#7a6873" textAnchor="end">{fmt(fin)}</text>
      {!v.length && <text x={W / 2} y={H / 2} textAnchor="middle" fontSize={16} fill="#7a6873">Aún no hay días anotados en este periodo</text>}
    </svg>
  )
}

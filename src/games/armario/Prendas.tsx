import type { Prenda } from '../../content/juegos'

/** Prenda dibujada sola (para elegir) en un lienzo 100×100. */
export function PrendaSola({ p, tamano = 130 }: { p: Prenda; tamano?: number }) {
  return <svg viewBox="0 0 100 100" width={tamano} height={tamano} aria-hidden>{forma(p, 50, 50, 1.6)}</svg>
}

/** Prenda puesta sobre Lía (coordenadas del dibujo de Lía, 200×220). Capa y botas se pintan aparte. */
export function PrendaPuesta({ p }: { p: Prenda }) {
  if (p.parte === 'cabeza') return <>{forma(p, 100, 28, 1)}</>
  if (p.parte === 'cuello') return <>{forma(p, 100, 100, 1)}</>
  if (p.parte === 'mano') return <>{forma(p, 158, 120, 1)}</>
  return null
}

function forma(p: Prenda, x: number, y: number, e: number) {
  const c = p.color
  const t = `translate(${x} ${y}) scale(${e})`
  switch (p.id.split('-')[0]) {
    case 'botas': return <g transform={t}><rect x={-22} y={-14} width={16} height={26} rx={6} fill={c} /><rect x={6} y={-14} width={16} height={26} rx={6} fill={c} />
      <rect x={-26} y={8} width={22} height={8} rx={4} fill={c} opacity={0.8} /><rect x={2} y={8} width={22} height={8} rx={4} fill={c} opacity={0.8} /></g>
    case 'gorro': return <g transform={t}><path d="M -26 6 Q -26 -24 0 -24 Q 26 -24 26 6 Z" fill={c} /><rect x={-30} y={2} width={60} height={10} rx={5} fill="#fff" opacity={0.8} /><circle cx={0} cy={-26} r={7} fill="#fff" /></g>
    case 'bufanda': return <g transform={t}><path d="M -30 -6 Q 0 6 30 -6 L 30 6 Q 0 18 -30 6 Z" fill={c} /><rect x={10} y={4} width={12} height={30} rx={4} fill={c} /></g>
    case 'paraguas': return <g transform={t}><path d="M -30 0 Q -30 -30 0 -32 Q 30 -30 30 0 Q 20 -6 15 0 Q 8 -6 0 0 Q -8 -6 -15 0 Q -20 -6 -30 0 Z" fill={c} /><path d="M 0 0 L 0 28 Q 0 34 -6 32" stroke="#4a3b47" strokeWidth={3} fill="none" /></g>
    case 'capa': return <g transform={t}><path d="M -24 -24 Q 0 -30 24 -24 L 32 26 Q 0 34 -32 26 Z" fill={c} />
      {p.id === 'capa-estrellas' ? [[-10, -6], [12, 4], [-4, 16]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={3} fill="#f7dc7a" />) : [[-10, -6], [12, 4], [-4, 16]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={4} fill="#fff" />)}</g>
    case 'flor': return <g transform={t}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={9 * Math.cos((a * Math.PI) / 180)} cy={9 * Math.sin((a * Math.PI) / 180)} r={7} fill={c} />)}<circle r={5} fill="#d96f98" /></g>
    case 'lazo': return <g transform={t}><path d="M 0 0 L -18 -10 L -18 10 Z M 0 0 L 18 -10 L 18 10 Z" fill={c} /><circle r={5} fill={c} /></g>
    case 'gafas': return <g transform={`translate(${x} ${y + (e === 1 ? 40 : 0)}) scale(${e})`}><circle cx={-12} cy={0} r={9} fill={c} opacity={0.85} /><circle cx={12} cy={0} r={9} fill={c} opacity={0.85} /><path d="M -3 0 L 3 0" stroke={c} strokeWidth={3} /></g>
    case 'corona': return <g transform={t}>{[-20, -10, 0, 10, 20].map((a, i) => <circle key={a} cx={a} cy={-Math.abs(a) * 0.2} r={6} fill={i % 2 ? '#f7dc7a' : c} />)}</g>
    default: return <circle cx={x} cy={y} r={10 * e} fill={c} />
  }
}

import type { Pose } from './poses'

type Props = { x: number; y: number; pose: Pose; separacion?: number; tinta?: string; mejillas?: string; escala?: number }

/** Ojos, cejas, boca y mejillas para cualquier personaje según la pose. */
export function Cara({ x, y, pose, separacion = 26, tinta = '#4a3b47', mejillas = '#f4a6c0', escala = 1 }: Props) {
  const ojos = [-separacion / 2, separacion / 2]
  const trazo = { stroke: tinta, strokeWidth: 3.2, strokeLinecap: 'round' as const, fill: 'none' }
  const feliz = pose === 'contenta' || pose === 'orgullosa'
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      {/* Mejillas */}
      <ellipse cx={-separacion / 2 - 9} cy={10} rx={7} ry={4.5} fill={mejillas} opacity={feliz ? 0.8 : 0.5} />
      <ellipse cx={separacion / 2 + 9} cy={10} rx={7} ry={4.5} fill={mejillas} opacity={feliz ? 0.8 : 0.5} />

      {/* Ojos */}
      {ojos.map((ox) => {
        if (feliz) return <path key={ox} d={`M ${ox - 5} 2 Q ${ox} -5 ${ox + 5} 2`} {...trazo} />
        if (pose === 'sonolienta') return <path key={ox} d={`M ${ox - 5} 0 Q ${ox} 4 ${ox + 5} 0`} {...trazo} />
        if (pose === 'sorprendida')
          return (
            <g key={ox}>
              <circle cx={ox} cy={0} r={5.5} fill="#fff" stroke={tinta} strokeWidth={2.5} />
              <circle cx={ox} cy={0.5} r={2.8} fill={tinta} />
            </g>
          )
        const lento = pose === 'escuchando'
        return (
          <g key={ox} className={lento ? 'parpadea-lento' : 'parpadea'}>
            <ellipse cx={ox} cy={0} rx={lento ? 4 : 3.6} ry={lento ? 4.6 : 4.2} fill={tinta} />
            <circle cx={ox + 1.3} cy={-1.6} r={1.3} fill="#fff" />
          </g>
        )
      })}

      {/* Cejas */}
      {pose === 'sorprendida' &&
        ojos.map((ox) => <path key={`c${ox}`} d={`M ${ox - 5} -12 Q ${ox} -15 ${ox + 5} -12`} {...trazo} strokeWidth={2.2} />)}
      {pose === 'escuchando' &&
        ojos.map((ox) => <path key={`c${ox}`} d={`M ${ox - 4} -10 Q ${ox} -12 ${ox + 4} -10`} {...trazo} strokeWidth={2} />)}

      {/* Boca */}
      {pose === 'neutra' && <path d="M -5 13 Q 0 16 5 13" {...trazo} />}
      {pose === 'escuchando' && <path d="M -4 13 Q 0 15.5 4 13" {...trazo} />}
      {pose === 'saludando' && <path d="M -7 12 Q 0 19 7 12" {...trazo} />}
      {feliz && <path d="M -8 11 Q 0 22 8 11 Z" fill={tinta} stroke={tinta} strokeWidth={2} strokeLinejoin="round" />}
      {feliz && <path d="M -4 16 Q 0 19 4 16" fill="#e98aa8" />}
      {pose === 'sorprendida' && <ellipse cx={0} cy={15} rx={4} ry={5} fill={tinta} />}
      {pose === 'sonolienta' && <ellipse cx={0} cy={15} rx={3.5} ry={4} fill={tinta} opacity={0.85} />}
    </g>
  )
}

/** Zetas lentas para la pose soñolienta. */
export function Zetas({ x, y, color = '#7a6873' }: { x: number; y: number; color?: string }) {
  return (
    <g className="flota" fill={color} fontFamily="var(--letra)" fontWeight={800}>
      <text x={x} y={y} fontSize={14}>z</text>
      <text x={x + 10} y={y - 12} fontSize={18}>z</text>
    </g>
  )
}

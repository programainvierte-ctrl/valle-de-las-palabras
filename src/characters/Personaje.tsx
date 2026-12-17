import { useId, type ReactNode } from 'react'
import { INCLINACION, type Pose } from './poses'

type Props = { pose: Pose; tamano?: number; titulo: string; children: (p: { pose: Pose }) => ReactNode }

/** Marco común: sombra de papel recortado, respiración e inclinación según la pose. */
export function Personaje({ pose, tamano = 200, titulo, children }: Props) {
  const id = useId().replace(/:/g, '')
  return (
    <svg viewBox="0 0 200 220" width={tamano} height={(tamano * 220) / 200} role="img" aria-label={titulo}>
      <defs>
        <filter id={`papel${id}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#4a3b47" floodOpacity="0.18" />
        </filter>
      </defs>
      <ellipse cx={100} cy={210} rx={62} ry={7} fill="#4a3b47" opacity={0.1} />
      <g transform={`rotate(${INCLINACION[pose]} 100 205)`}>
        <g className="respira" filter={`url(#papel${id})`}>
          {children({ pose })}
        </g>
      </g>
    </svg>
  )
}

/** Brazo redondeado: abajo, saludando u orgulloso (arriba). */
export function Brazo({ x, y, lado, pose, color, mano, largo = 38, grosor = 13 }: {
  x: number; y: number; lado: -1 | 1; pose: Pose; color: string; mano: string; largo?: number; grosor?: number
}) {
  const saluda = pose === 'saludando' && lado === 1
  const arriba = pose === 'orgullosa'
  const angulo = saluda ? -150 * lado : arriba ? -125 * lado : -20 * lado
  return (
    <g transform={`translate(${x} ${y}) rotate(${angulo})`}>
      <g className={saluda ? 'saluda' : undefined} style={{ transformOrigin: '0 0' }}>
        <line x1={0} y1={0} x2={0} y2={largo} stroke={color} strokeWidth={grosor} strokeLinecap="round" />
        <circle cx={0} cy={largo + 2} r={grosor / 2 + 1.5} fill={mano} />
      </g>
    </g>
  )
}

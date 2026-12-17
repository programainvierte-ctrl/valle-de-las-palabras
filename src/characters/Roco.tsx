import { Brazo, Personaje } from './Personaje'
import { Cara, Zetas } from './Cara'
import type { Pose } from './poses'
import { useColores } from './colores'

const PELAJE = '#b07a4f'
const CLARO = '#e8c39a'

/** Roco, el oso forzudo: enorme, suave, con bufanda de lana. */
export function Roco({ pose = 'neutra', tamano }: { pose?: Pose; tamano?: number }) {
  const bufanda = useColores().bufanda ?? '#f4a6c0'
  const rayas = bufanda === '#8db36b' ? '#fdf1e6' : '#8db36b'
  return (
    <Personaje pose={pose} tamano={tamano} titulo="Roco, el oso forzudo">
      {() => (
        <>
          {/* Piernas */}
          <ellipse cx={72} cy={194} rx={22} ry={14} fill={PELAJE} />
          <ellipse cx={128} cy={194} rx={22} ry={14} fill={PELAJE} />
          {/* Cuerpo grande */}
          <ellipse cx={100} cy={146} rx={62} ry={54} fill={PELAJE} />
          <ellipse cx={100} cy={156} rx={38} ry={34} fill={CLARO} />
          {/* Brazos */}
          <Brazo x={44} y={128} lado={-1} pose={pose} color={PELAJE} mano={PELAJE} largo={40} grosor={24} />
          <Brazo x={156} y={128} lado={1} pose={pose} color={PELAJE} mano={PELAJE} largo={40} grosor={24} />
          {/* Cabeza */}
          <circle cx={62} cy={40} r={16} fill={PELAJE} />
          <circle cx={138} cy={40} r={16} fill={PELAJE} />
          <circle cx={62} cy={40} r={8} fill="#f4a6c0" />
          <circle cx={138} cy={40} r={8} fill="#f4a6c0" />
          <circle cx={100} cy={70} r={44} fill={PELAJE} />
          <ellipse cx={100} cy={80} rx={22} ry={17} fill={CLARO} />
          <ellipse cx={100} cy={70} rx={5.5} ry={4} fill="#4a3b47" />
          <Cara x={100} y={62} pose={pose} separacion={38} escala={1.05} />
          {/* Bufanda de lana rosa con rayas verdes */}
          <path d="M 58 104 Q 100 120 142 104 L 144 118 Q 100 134 56 118 Z" fill={bufanda} />
          <path d="M 120 116 L 128 158 L 112 160 L 108 120 Z" fill={bufanda} />
          {[70, 90, 110, 130].map((x) => (
            <line key={x} x1={x} y1={106 + Math.abs(x - 100) * -0.1} x2={x} y2={126} stroke={rayas} strokeWidth={4} opacity={0.8} />
          ))}
          <line x1={114} y1={140} x2={126} y2={139} stroke={rayas} strokeWidth={4} />
          <line x1={113} y1={150} x2={127} y2={149} stroke={rayas} strokeWidth={4} />
          {pose === 'sonolienta' && <Zetas x={148} y={26} />}
        </>
      )}
    </Personaje>
  )
}

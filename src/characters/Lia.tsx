import { Brazo, Personaje } from './Personaje'
import { Cara, Zetas } from './Cara'
import type { Pose } from './poses'
import { useColores } from './colores'

const PIEL = '#f6cfb0'
const PELO = '#6b4a3a'

/** Lía, la princesa jardinera: pelo corto y rizado, capa de retales, botas de agua y corona de hojas. */
export function Lia({ pose = 'neutra', tamano, capa, botas, children }: { pose?: Pose; tamano?: number; capa?: string; botas?: string; children?: React.ReactNode }) {
  const elegida = useColores().capa
  capa = capa ?? elegida
  return (
    <Personaje pose={pose} tamano={tamano} titulo="Lía, la princesa jardinera">
      {() => (
        <>
          {/* Capa de retales */}
          <path d="M 62 96 Q 100 84 138 96 L 150 178 Q 100 188 50 178 Z" fill={capa ?? "#c9b3e6"} />
          {!capa && <>
          <path d="M 62 96 L 56 140 L 100 138 L 100 90 Q 80 90 62 96 Z" fill="#f4a6c0" />
          <path d="M 138 96 L 146 150 L 100 150 L 100 90 Q 120 90 138 96 Z" fill="#fbd9e5" />
          <path d="M 56 140 L 50 178 Q 75 184 100 184 L 100 138 Z" fill="#f7c59f" />
          <path d="M 62 96 L 50 178 M 100 90 L 100 184 M 56 140 L 146 150" stroke="#fff" strokeWidth={1.6} strokeDasharray="4 4" opacity={0.8} fill="none" />
          </>}
          {/* Botas de agua */}
          <rect x={74} y={170} width={20} height={32} rx={8} fill={botas ?? "#8db36b"} />
          <rect x={106} y={170} width={20} height={32} rx={8} fill={botas ?? "#8db36b"} />
          <rect x={70} y={194} width={28} height={10} rx={5} fill="#5f8a45" />
          <rect x={102} y={194} width={28} height={10} rx={5} fill="#5f8a45" />
          {/* Vestido */}
          <path d="M 76 100 Q 100 94 124 100 L 132 172 Q 100 178 68 172 Z" fill="#d96f98" />
          <path d="M 70 158 Q 100 166 130 158" stroke="#fbd9e5" strokeWidth={4} fill="none" strokeLinecap="round" />
          {/* Brazos */}
          <Brazo x={76} y={108} lado={-1} pose={pose} color="#d96f98" mano={PIEL} largo={34} />
          <Brazo x={124} y={108} lado={1} pose={pose} color="#d96f98" mano={PIEL} largo={34} />
          {/* Cabeza */}
          <g>
            {[...Array(9)].map((_, i) => {
              const a = (Math.PI * (i + 0.5)) / 9 + Math.PI
              return <circle key={i} cx={100 + Math.cos(a) * 38} cy={66 + Math.sin(a) * 36} r={14} fill={PELO} />
            })}
            <circle cx={64} cy={78} r={12} fill={PELO} />
            <circle cx={136} cy={78} r={12} fill={PELO} />
            <circle cx={100} cy={66} r={36} fill={PIEL} />
            {[76, 90, 104, 118].map((x, i) => <circle key={x} cx={x + 3} cy={40 + (i % 2) * 2} r={10} fill={PELO} />)}
            {/* Corona de hojas */}
            {[-28, -14, 0, 14, 28].map((dx, i) => (
              <path key={dx} d="M 0 0 Q -7 -12 0 -22 Q 7 -12 0 0 Z" fill={i % 2 ? '#8db36b' : '#5f8a45'}
                transform={`translate(${100 + dx} ${34 + Math.abs(dx) * 0.25}) rotate(${dx * 1.2})`} />
            ))}
            <circle cx={100} cy={22} r={4} fill="#f4a6c0" />
            <Cara x={100} y={68} pose={pose} separacion={26} />
          </g>
          {children}
          {pose === 'sonolienta' && <Zetas x={140} y={30} />}
        </>
      )}
    </Personaje>
  )
}

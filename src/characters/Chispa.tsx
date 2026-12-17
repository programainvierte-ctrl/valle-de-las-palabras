import { Personaje } from './Personaje'
import { Cara, Zetas } from './Cara'
import type { Pose } from './poses'

const PIEL = '#f7b8a0'
const VIENTRE = '#fde3cf'

/** Chispa, la dragoncita mensajera: pequeña como un gato, alas suaves y cola en rizo. Reparte cartas y estrellas. */
export function Chispa({ pose = 'neutra', tamano }: { pose?: Pose; tamano?: number }) {
  const saluda = pose === 'saludando'
  const arriba = pose === 'orgullosa'
  return (
    <Personaje pose={pose} tamano={tamano} titulo="Chispa, la dragoncita mensajera">
      {() => (
        <g className={pose === 'sonolienta' ? undefined : 'flota'}>
          {/* Cola en rizo */}
          <path d="M 128 170 Q 172 176 168 146 Q 164 126 148 136 Q 140 146 152 150" stroke={PIEL} strokeWidth={12} fill="none" strokeLinecap="round" />
          <path d="M 150 150 l 10 -4 l -2 10 z" fill="#f4a6c0" />
          {/* Alas */}
          <path d="M 76 120 Q 30 86 26 126 Q 46 120 56 136 Q 62 124 76 132 Z" fill="#c9b3e6" />
          <path d="M 124 120 Q 170 86 174 126 Q 154 120 144 136 Q 138 124 124 132 Z" fill="#c9b3e6" />
          {/* Cuerpo */}
          <ellipse cx={100} cy={160} rx={36} ry={38} fill={PIEL} />
          <ellipse cx={100} cy={168} rx={22} ry={24} fill={VIENTRE} />
          <ellipse cx={82} cy={196} rx={12} ry={8} fill={PIEL} />
          <ellipse cx={118} cy={196} rx={12} ry={8} fill={PIEL} />
          {/* Bracito con estrella */}
          <g transform={`translate(126 146) rotate(${saluda ? -140 : arriba ? -120 : 30})`}>
            <g className={saluda ? 'saluda' : undefined} style={{ transformOrigin: '0 0' }}>
              <line x1={0} y1={0} x2={0} y2={22} stroke={PIEL} strokeWidth={10} strokeLinecap="round" />
              {arriba && <path d="M 0 22 l 4 9 l 10 1 l -7 7 l 2 10 l -9 -5 l -9 5 l 2 -10 l -7 -7 l 10 -1 z" fill="#f7dc7a" transform="translate(0 4)" />}
            </g>
          </g>
          <line x1={76} y1={146} x2={68} y2={166} stroke={PIEL} strokeWidth={10} strokeLinecap="round" />
          {/* Cabeza */}
          <path d="M 76 58 L 70 34 L 90 50 Z" fill="#f4a6c0" />
          <path d="M 124 58 L 130 34 L 110 50 Z" fill="#f4a6c0" />
          <circle cx={100} cy={86} r={40} fill={PIEL} />
          <Cara x={100} y={80} pose={pose} separacion={30} />
          {pose === 'sonolienta' && <Zetas x={140} y={50} />}
        </g>
      )}
    </Personaje>
  )
}

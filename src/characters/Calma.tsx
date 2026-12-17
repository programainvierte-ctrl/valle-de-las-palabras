import { Personaje } from './Personaje'
import { Cara, Zetas } from './Cara'
import type { Pose } from './poses'

const PIEL = '#b9e2c8'
const RETALES = ['#9ed9cc', '#f4a6c0', '#f7dc7a', '#c9b3e6', '#8db36b', '#f7c59f']

/** Calma, la tortuga cuentacuentos: caparazón de retales como una colcha y gafas diminutas. */
export function Calma({ pose = 'neutra', tamano }: { pose?: Pose; tamano?: number }) {
  const saluda = pose === 'saludando'
  const arriba = pose === 'orgullosa'
  return (
    <Personaje pose={pose} tamano={tamano} titulo="Calma, la tortuga cuentacuentos">
      {() => (
        <>
          {/* Patas */}
          <ellipse cx={58} cy={190} rx={16} ry={12} fill={PIEL} />
          <ellipse cx={142} cy={190} rx={16} ry={12} fill={PIEL} />
          {/* Pata delantera que saluda */}
          <g transform={`translate(150 150) rotate(${saluda ? -70 : arriba ? -40 : 10})`}>
            <g className={saluda ? 'saluda' : undefined} style={{ transformOrigin: '0 0' }}>
              <ellipse cx={14} cy={0} rx={18} ry={10} fill={PIEL} />
            </g>
          </g>
          {/* Caparazón: colcha de retales */}
          <clipPath id="caparazon"><path d="M 34 180 Q 36 92 100 88 Q 164 92 166 180 Z" /></clipPath>
          <g clipPath="url(#caparazon)">
            {[0, 1, 2, 3].map((fila) =>
              [0, 1, 2, 3, 4].map((col) => (
                <rect key={`${fila}-${col}`} x={30 + col * 28} y={86 + fila * 24} width={28} height={24}
                  fill={RETALES[(fila * 2 + col) % RETALES.length]} />
              )),
            )}
            {[0, 1, 2, 3, 4, 5].map((c) => (
              <line key={c} x1={30 + c * 28} y1={86} x2={30 + c * 28} y2={190} stroke="#fff" strokeWidth={1.6} strokeDasharray="4 4" />
            ))}
            {[0, 1, 2, 3].map((f) => (
              <line key={f} x1={30} y1={86 + f * 24} x2={170} y2={86 + f * 24} stroke="#fff" strokeWidth={1.6} strokeDasharray="4 4" />
            ))}
          </g>
          <path d="M 30 180 Q 100 192 170 180" stroke="#5f8a45" strokeWidth={8} fill="none" strokeLinecap="round" />
          {/* Cabeza */}
          <path d="M 60 120 Q 46 100 52 80" stroke={PIEL} strokeWidth={24} fill="none" strokeLinecap="round" />
          <circle cx={58} cy={62} r={32} fill={PIEL} />
          <Cara x={58} y={64} pose={pose} separacion={24} mejillas="#f4a6c0" />
          {/* Gafas diminutas */}
          {pose !== 'sonolienta' && (
            <g fill="none" stroke="#7a6873" strokeWidth={2}>
              <circle cx={46} cy={64} r={8} />
              <circle cx={70} cy={64} r={8} />
              <path d="M 54 63 Q 58 60 62 63" />
            </g>
          )}
          {pose === 'sonolienta' && <Zetas x={88} y={30} />}
        </>
      )}
    </Personaje>
  )
}

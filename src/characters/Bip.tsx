/** Bip, el robot de cuerda: solo aparece en el enfoque Westmead. Habla a compás porque funciona con una manivela. */
export function Bip({ tamano = 200, girando = false }: { tamano?: number; girando?: boolean }) {
  return (
    <svg viewBox="0 0 200 220" width={tamano} height={tamano * 1.1} role="img" aria-label="Bip, el robot de cuerda">
      <title>Bip, el robot de cuerda</title>
      <g className="flota">
        {/* Antena */}
        <line x1={100} y1={30} x2={100} y2={50} stroke="#8a8fa8" strokeWidth={6} strokeLinecap="round" />
        <circle cx={100} cy={26} r={9} fill="#f4a6c0" />
        {/* Cabeza */}
        <rect x={48} y={50} width={104} height={74} rx={26} fill="#cfe3ea" stroke="#9fb8c4" strokeWidth={4} />
        <circle cx={80} cy={86} r={9} fill="#4a4060" /><circle cx={120} cy={86} r={9} fill="#4a4060" />
        <circle cx={83} cy={83} r={3} fill="#fff" /><circle cx={123} cy={83} r={3} fill="#fff" />
        <path d="M 84 106 Q 100 116 116 106" stroke="#4a4060" strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={66} cy={104} r={7} fill="#f4a6c0" opacity={0.6} /><circle cx={134} cy={104} r={7} fill="#f4a6c0" opacity={0.6} />
        {/* Cuerpo */}
        <rect x={60} y={128} width={80} height={62} rx={18} fill="#a9d18e" stroke="#86b46a" strokeWidth={4} />
        <circle cx={86} cy={152} r={6} fill="#f7dc7a" /><circle cx={100} cy={152} r={6} fill="#f4a6c0" /><circle cx={114} cy={152} r={6} fill="#c9b3e6" />
        {/* Piernas */}
        <rect x={74} y={190} width={16} height={20} rx={6} fill="#8a8fa8" /><rect x={110} y={190} width={16} height={20} rx={6} fill="#8a8fa8" />
        {/* Manivela */}
        <g transform="translate(150 158)">
          <rect x={-10} y={-5} width={18} height={10} rx={4} fill="#8a8fa8" />
          <g className={girando ? 'manivela-gira' : undefined} style={{ transformOrigin: '12px 0' }}>
            <rect x={8} y={-24} width={8} height={48} rx={4} fill="#d9a55b" />
            <circle cx={12} cy={-24} r={7} fill="#f4a6c0" /><circle cx={12} cy={24} r={7} fill="#f4a6c0" />
          </g>
        </g>
      </g>
    </svg>
  )
}

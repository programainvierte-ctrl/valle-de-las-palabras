import type { ReactNode } from 'react'
import { Calma, Chispa, Lia, Roco } from '../characters'
import { palabra } from '../content/vocabulario'

/** Dibujos sencillos de papel recortado para cuentos, cartas y elecciones. Todos originales. */
const D: Record<string, ReactNode> = {
  gato: (<g><ellipse cx={50} cy={66} rx={26} ry={20} fill="#f7c59f" /><circle cx={50} cy={40} r={18} fill="#f7c59f" />
    <path d="M36 30 L34 12 L46 24Z M64 30 L66 12 L54 24Z" fill="#f7c59f" /><circle cx={44} cy={40} r={2.5} fill="#4a3b47" /><circle cx={56} cy={40} r={2.5} fill="#4a3b47" />
    <path d="M47 46 Q50 49 53 46" stroke="#4a3b47" strokeWidth={2} fill="none" /><path d="M74 70 Q92 60 86 44" stroke="#f7c59f" strokeWidth={7} fill="none" strokeLinecap="round" /></g>),
  perro: (<g><ellipse cx={46} cy={66} rx={28} ry={20} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} /><circle cx={66} cy={42} r={18} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} />
    <ellipse cx={78} cy={46} rx={7} ry={13} fill="#b07a4f" transform="rotate(-20 78 46)" /><ellipse cx={56} cy={42} rx={6} ry={11} fill="#b07a4f" transform="rotate(20 56 42)" />
    <circle cx={64} cy={40} r={2.5} fill="#4a3b47" /><circle cx={80} cy={48} r={3.5} fill="#4a3b47" /><path d="M18 60 Q6 48 12 38" stroke="#fdf1e6" strokeWidth={7} fill="none" strokeLinecap="round" /></g>),
  conejo: (<g><ellipse cx={50} cy={70} rx={24} ry={18} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} /><ellipse cx={42} cy={22} rx={7} ry={20} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} /><ellipse cx={58} cy={22} rx={7} ry={20} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} />
    <ellipse cx={42} cy={24} rx={3} ry={13} fill="#f4a6c0" /><ellipse cx={58} cy={24} rx={3} ry={13} fill="#f4a6c0" /><circle cx={50} cy={46} r={17} fill="#fdf1e6" stroke="#e8d8c8" strokeWidth={2} />
    <circle cx={44} cy={44} r={2.5} fill="#4a3b47" /><circle cx={56} cy={44} r={2.5} fill="#4a3b47" /><ellipse cx={50} cy={50} rx={2.5} ry={2} fill="#d96f98" /><circle cx={76} cy={74} r={7} fill="#fff" stroke="#e8d8c8" strokeWidth={2} /></g>),
  pera: (<g><path d="M50 22 Q62 22 62 38 Q62 46 70 56 Q80 70 70 82 Q50 94 30 82 Q20 70 30 56 Q38 46 38 38 Q38 22 50 22Z" fill="#b9d37c" /><path d="M50 24 Q52 14 58 10" stroke="#b07a4f" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M56 14 Q68 8 72 18 Q62 22 56 14Z" fill="#5f8a45" /></g>),
  fresa: (<g><path d="M22 40 Q50 24 78 40 Q78 70 50 90 Q22 70 22 40Z" fill="#e8607a" />{[[38, 48], [52, 46], [64, 52], [44, 62], [58, 64], [50, 76]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={2} ry={3} fill="#f7dc7a" />)}
    <path d="M30 36 Q40 22 50 32 Q60 22 70 36 Q60 42 50 36 Q40 42 30 36Z" fill="#5f8a45" /><rect x={48} y={18} width={4} height={12} rx={2} fill="#5f8a45" /></g>),
  galleta: (<g><circle cx={50} cy={52} r={34} fill="#d9a55b" /><circle cx={50} cy={52} r={34} fill="none" stroke="#b07a4f" strokeWidth={3} />{[[38, 40], [60, 38], [50, 56], [34, 62], [64, 64]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4.5} fill="#6b4a3a" />)}</g>),
  sombrero: (<g><ellipse cx={50} cy={64} rx={40} ry={10} fill="#f7dc7a" /><path d="M28 64 Q28 30 50 30 Q72 30 72 64Z" fill="#f7dc7a" /><rect x={28} y={54} width={44} height={8} fill="#d96f98" /></g>),
  arbol: (<g><rect x={44} y={56} width={12} height={34} rx={5} fill="#b07a4f" /><circle cx={50} cy={42} r={30} fill="#7aa75a" /><circle cx={36} cy={50} r={16} fill="#5f8a45" /></g>),
  nube: (<g fill="#fff" stroke="#d6e8f5" strokeWidth={2}><ellipse cx={50} cy={58} rx={38} ry={18} /><circle cx={36} cy={46} r={16} /><circle cx={58} cy={40} r={20} /></g>),
  luna: (<g><circle cx={50} cy={50} r={40} fill="#2e3a66" /><path d="M62 22 A28 28 0 1 0 62 78 A22 22 0 1 1 62 22Z" fill="#fdf1e6" /><circle cx={26} cy={30} r={2.5} fill="#f7dc7a" /></g>),
  castillo: (<g><rect x={22} y={40} width={56} height={46} rx={6} fill="#fbd9e5" /><rect x={14} y={26} width={18} height={60} rx={5} fill="#f4a6c0" /><rect x={68} y={26} width={18} height={60} rx={5} fill="#f4a6c0" />
    <path d="M11 28 L23 8 L35 28Z M65 28 L77 8 L89 28Z" fill="#c9b3e6" /><path d="M40 86 V66 Q50 54 60 66 V86Z" fill="#d96f98" /></g>),
  mesa: (<g><rect x={14} y={40} width={72} height={10} rx={4} fill="#d9a55b" /><rect x={20} y={50} width={8} height={36} fill="#b07a4f" /><rect x={72} y={50} width={8} height={36} fill="#b07a4f" /><circle cx={40} cy={34} r={7} fill="#f7c59f" /></g>),
  pelota: (<g><circle cx={50} cy={54} r={30} fill="#f4a6c0" /><path d="M22 46 Q50 60 78 46" stroke="#fff" strokeWidth={6} fill="none" /><path d="M50 24 Q40 54 50 84" stroke="#f7dc7a" strokeWidth={6} fill="none" /></g>),
  abeja: (<g><ellipse cx={50} cy={56} rx={24} ry={18} fill="#f7dc7a" /><rect x={42} y={40} width={6} height={32} fill="#4a3b47" /><rect x={56} y={40} width={6} height={32} fill="#4a3b47" />
    <ellipse cx={40} cy={34} rx={12} ry={8} fill="#e8f4fb" /><ellipse cx={60} cy={32} rx={12} ry={8} fill="#e8f4fb" /><circle cx={30} cy={54} r={2.5} fill="#4a3b47" /></g>),
  miel: (<g><rect x={26} y={34} width={48} height={50} rx={12} fill="#f7dc7a" stroke="#d9a55b" strokeWidth={3} /><rect x={30} y={24} width={40} height={12} rx={4} fill="#d96f98" /><path d="M34 56 Q50 66 66 56" stroke="#d9a55b" strokeWidth={4} fill="none" /></g>),
  carta: (<g><rect x={16} y={28} width={68} height={48} rx={6} fill="#fbd9e5" stroke="#d96f98" strokeWidth={3} /><path d="M16 30 L50 56 L84 30" stroke="#d96f98" strokeWidth={3} fill="none" /><path d="M50 60 l4 -5 a3 3 0 1 0 -4 -4 a3 3 0 1 0 -4 4z" fill="#d96f98" /></g>),
  estrella: (<path d="M50 12 L60 38 L88 40 L66 58 L74 86 L50 70 L26 86 L34 58 L12 40 L40 38Z" fill="#f7dc7a" stroke="#d9a55b" strokeWidth={3} strokeLinejoin="round" />),
  flor: (<g>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={50 + 16 * Math.cos((a * Math.PI) / 180)} cy={44 + 16 * Math.sin((a * Math.PI) / 180)} r={12} fill="#f4a6c0" />)}
    <circle cx={50} cy={44} r={10} fill="#f7dc7a" /><rect x={48} y={58} width={4} height={30} fill="#5f8a45" /></g>),
  pato: (<g><ellipse cx={46} cy={64} rx={28} ry={18} fill="#f7dc7a" /><circle cx={68} cy={42} r={14} fill="#f7dc7a" /><path d="M80 42 L94 46 L80 50Z" fill="#f7c59f" /><circle cx={70} cy={38} r={2.5} fill="#4a3b47" /></g>),
  pan: (<g><path d="M14 60 Q14 32 50 32 Q86 32 86 60 L86 70 Q50 78 14 70Z" fill="#d9a55b" /><path d="M30 46 L36 40 M48 44 L54 38 M66 46 L72 40" stroke="#b07a4f" strokeWidth={4} strokeLinecap="round" /></g>),
  sol: (<g><circle cx={50} cy={50} r={22} fill="#f7dc7a" />{[...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={50 + 30 * Math.cos(a)} y1={50 + 30 * Math.sin(a)} x2={50 + 40 * Math.cos(a)} y2={50 + 40 * Math.sin(a)} stroke="#f7dc7a" strokeWidth={6} strokeLinecap="round" /> })}</g>),
  casa: (<g><rect x={22} y={44} width={56} height={42} rx={6} fill="#fbd9e5" /><path d="M14 48 L50 16 L86 48Z" fill="#d96f98" /><rect x={42} y={60} width={16} height={26} rx={4} fill="#b07a4f" /></g>),
  agua: (<path d="M50 14 Q76 50 76 64 A26 26 0 0 1 24 64 Q24 50 50 14Z" fill="#9ed9cc" />),
  mama: (<g><circle cx={50} cy={34} r={18} fill="#f6cfb0" /><path d="M30 34 Q30 10 50 12 Q72 10 70 40 Q66 22 50 22 Q36 22 30 40Z" fill="#6b4a3a" /><path d="M26 90 Q28 56 50 54 Q72 56 74 90Z" fill="#f4a6c0" /></g>),
  papa: (<g><circle cx={50} cy={34} r={18} fill="#f6cfb0" /><path d="M32 30 Q34 14 50 14 Q66 14 68 30 Q60 22 50 22 Q40 22 32 30Z" fill="#4a3b47" /><path d="M26 90 Q28 56 50 54 Q72 56 74 90Z" fill="#8db36b" /></g>),
}

const PERSONAJES: Record<string, (t: number) => ReactNode> = {
  oso: (t) => <Roco pose="contenta" tamano={t} />, princesa: (t) => <Lia pose="contenta" tamano={t} />,
  tortuga: (t) => <Calma pose="contenta" tamano={t} />, dragon: (t) => <Chispa pose="contenta" tamano={t} />,
}

export function Dibujo({ id, tamano = 120 }: { id: string; tamano?: number }) {
  if (PERSONAJES[id]) return <>{PERSONAJES[id](tamano)}</>
  if (D[id]) return <svg viewBox="0 0 100 100" width={tamano} height={tamano} aria-hidden>{D[id]}</svg>
  // Lo que no tiene dibujo propio usa el emoji del iPad, como una pegatina.
  const p = palabra(id)
  if (p) return <span className="dibujo-emoji" style={{ width: tamano, height: tamano, fontSize: tamano * 0.74 }} aria-hidden>{p.dibujo}</span>
  return <svg viewBox="0 0 100 100" width={tamano} height={tamano} aria-hidden>{D.estrella}</svg>
}

export const DIBUJOS_DISPONIBLES = Object.keys(D)

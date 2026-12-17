import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { nenufares as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const DIBUJOS = ['gato', 'pato', 'flor', 'sol', 'pelota', 'abeja']
const NOMBRE: Record<string, string> = { gato: 'un gato', pato: 'un pato', flor: 'una flor', sol: 'el sol', pelota: 'una pelota', abeja: 'una abeja' }

/** 5 · Nenúfares: me toca, te toca. La concha pasa de mano en mano; hablar sin concha no se penaliza. */
function Nenufares({ ctx }: { ctx: ContextoJuego }) {
  const fila = useMemo(() => [...DIBUJOS].sort(() => Math.random() - 0.5), [])
  const [rana, setRana] = useState(-1)
  const [concha, setConcha] = useState<'adulto' | 'nina'>('adulto')
  const fin = rana >= fila.length - 1

  useEffect(() => {
    if (fin) { audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: T.final }]); const t = setTimeout(ctx.terminar, 5000); return () => clearTimeout(t) }
    const sig = fila[rana + 1]
    ctx.proponer(concha === 'adulto'
      ? [...(rana < 0 ? [{ tipo: 'leer' as const, texto: T.inicio }] : []), { tipo: 'comentario', texto: T.turnoAdulto(NOMBRE[sig]) }, { tipo: 'nota', texto: T.nota }]
      : [{ tipo: 'nota', texto: T.turnoNina }])
  }, [rana, concha]) // eslint-disable-line react-hooks/exhaustive-deps

  const saltar = () => { if (fin) return; setRana((r) => r + 1); setConcha((c) => (c === 'adulto' ? 'nina' : 'adulto')) }

  return (
    <Escena lugar="estanque" alCasita={ctx.terminar}>
      <div className="nenufares">
        {fila.map((d, i) => (
          <Tocable key={d} etiqueta={NOMBRE[d]} alTocar={() => i === rana + 1 && saltar()} clase={`nenufar ${i === rana + 1 ? 'siguiente' : ''}`}>
            <Dibujo id={d} tamano={70} />
            {rana === i && <span className="rana aparece" aria-hidden><Rana /></span>}
          </Tocable>
        ))}
      </div>
      <div className={`concha concha-${concha}`} aria-hidden>
        <svg viewBox="0 0 100 90" width={110} height={100}><path d="M50 84 L10 30 Q50 -6 90 30 Z" fill="#fbd9e5" stroke="#d96f98" strokeWidth={3} />{[25, 38, 50, 62, 75].map((x) => <path key={x} d={`M50 84 L${x} 16`} stroke="#d96f98" strokeWidth={2} />)}</svg>
      </div>
    </Escena>
  )
}

function Rana() {
  return <svg viewBox="0 0 100 80" width={80} height={64}><ellipse cx={50} cy={52} rx={36} ry={24} fill="#8db36b" /><circle cx={32} cy={26} r={13} fill="#8db36b" /><circle cx={68} cy={26} r={13} fill="#8db36b" />
    <circle cx={32} cy={24} r={6} fill="#fff" /><circle cx={68} cy={24} r={6} fill="#fff" /><circle cx={32} cy={25} r={3} fill="#4a3b47" /><circle cx={68} cy={25} r={3} fill="#4a3b47" /><path d="M36 54 Q50 64 64 54" stroke="#4a3b47" strokeWidth={3} fill="none" /></svg>
}

export const moduloNenufares: ModuloJuego = {
  id: 'nenufares', nombre: 'Nenúfares: me toca, te toca', lugar: 'estanque', niveles: [1, 2, 3], enfoques: 'todos', pegatina: 'pato', icono: 'pato', Componente: Nenufares,
}

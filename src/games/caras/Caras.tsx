import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Roco } from '../../characters'
import { caras as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

type Emocion = 'contento' | 'triste' | 'sorprendido' | 'enfadado'
const POSE_EMOCION = { contento: 'contenta', triste: 'triste', sorprendido: 'sorprendida', enfadado: 'enfadada' } as const
const EVENTO_DIBUJO: Record<string, string> = { miel: 'miel', flor: 'flor', ruido: 'estrella', torre: 'casa' }

/** 7 · Las caras de Roco: nombrar emociones y una forma de calmarse (abrazo de oso). Cualquier cara que elija vale. */
function Caras({ ctx }: { ctx: ContextoJuego }) {
  const eventos = useMemo(() => [...T.eventos].sort(() => Math.random() - 0.5).slice(0, 3), [])
  const [i, setI] = useState(0)
  const [paso, setPaso] = useState<'evento' | 'abrazo'>('evento')
  const ev = eventos[i]
  const otras: Emocion[] = ['contento', 'triste', 'sorprendido', 'enfadado']
  const opciones = useMemo(() => {
    if (!ev) return []
    const otra = otras.filter((o) => o !== ev.emocion)[Math.floor(Math.random() * 3)]
    return [ev.emocion as Emocion, otra].sort(() => Math.random() - 0.5)
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!ev) { ctx.proponer([{ tipo: 'leer', texto: T.final }]); const t = setTimeout(ctx.terminar, 4000); return () => clearTimeout(t) }
    ctx.proponer(paso === 'evento' ? [{ tipo: 'leer', texto: ev.texto }] : [{ tipo: 'comentario', texto: ev.palabra }, { tipo: 'leer', texto: T.abrazo }])
  }, [i, paso]) // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = () => {
    setPaso('abrazo')
    audio.celebracion()
    setTimeout(() => { setPaso('evento'); setI((x) => x + 1) }, 7000)
  }

  return (
    <Escena lugar="bosque" alCasita={ctx.salir}>
      <div className="juego-fila">
        <div className={paso === 'abrazo' ? 'abrazo-oso' : ''}><Roco pose={!ev ? 'contenta' : paso === 'abrazo' ? 'contenta' : POSE_EMOCION[ev.emocion as Emocion]} tamano={260} /></div>
        {ev && paso === 'evento' && <div className="aparece"><Dibujo id={EVENTO_DIBUJO[ev.id]} tamano={120} /></div>}
        {ev && paso === 'evento' && (
          <div className="caras-opciones">
            {opciones.map((o) => <Tocable key={o} etiqueta={o} alTocar={elegir}><CaraEmocion e={o} /></Tocable>)}
          </div>
        )}
      </div>
    </Escena>
  )
}

export function CaraEmocion({ e, tamano = 110 }: { e: Emocion; tamano?: number }) {
  const t = '#4a3b47'
  return (
    <svg viewBox="0 0 100 100" width={tamano} height={tamano} aria-hidden>
      <circle cx={50} cy={50} r={44} fill="#f7dc7a" />
      {e === 'contento' && <><path d="M30 42 Q35 34 40 42 M60 42 Q65 34 70 42" stroke={t} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M30 60 Q50 80 70 60" stroke={t} strokeWidth={4} fill="none" strokeLinecap="round" /></>}
      {e === 'triste' && <><circle cx={35} cy={42} r={4} fill={t} /><circle cx={65} cy={42} r={4} fill={t} /><path d="M32 72 Q50 58 68 72" stroke={t} strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M65 50 q-3 8 0 10 q3 -2 0 -10" fill="#a9d3f0" /></>}
      {e === 'sorprendido' && <><circle cx={35} cy={40} r={6} fill="#fff" stroke={t} strokeWidth={3} /><circle cx={65} cy={40} r={6} fill="#fff" stroke={t} strokeWidth={3} /><ellipse cx={50} cy={68} rx={8} ry={10} fill={t} /></>}
      {e === 'enfadado' && <><path d="M28 34 L42 40 M72 34 L58 40" stroke={t} strokeWidth={4} strokeLinecap="round" /><circle cx={36} cy={46} r={4} fill={t} /><circle cx={64} cy={46} r={4} fill={t} /><path d="M34 70 L66 70" stroke={t} strokeWidth={4} strokeLinecap="round" /></>}
    </svg>
  )
}

export const moduloCaras: ModuloJuego = {
  id: 'caras', nombre: 'Las caras de Roco', lugar: 'bosque', niveles: [1, 2, 3], enfoques: 'todos', pegatina: 'miel', icono: 'corazon', Componente: Caras,
}

import { useEffect, useState } from 'react'
import { audio } from '../../audio/engine'
import { Roco } from '../../characters'
import { puente } from '../../content/juegos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

type Pieza = 'tronco' | 'piedra' | 'cuerda'
const HUECOS = 6

/** 9 · Construimos un puente: no hay forma correcta; cualquier puente aguanta. */
function Puente({ ctx }: { ctx: ContextoJuego }) {
  const [piezas, setPiezas] = useState<Pieza[]>([])
  const [cruza, setCruza] = useState(false)
  const roco = ctx.nombres.roco
  const lleno = piezas.length >= HUECOS

  useEffect(() => { ctx.proponer([{ tipo: 'leer', texto: puente.inicio(roco) }, { tipo: 'nota', texto: puente.nota }]) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!lleno) return
    const t1 = setTimeout(() => { setCruza(true); audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: puente.final(roco) }]) }, 1200)
    const t2 = setTimeout(ctx.terminar, 9000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [lleno]) // eslint-disable-line react-hooks/exhaustive-deps

  const poner = (p: Pieza) => {
    if (lleno) return
    setPiezas((x) => [...x, p])
    ctx.proponer([{ tipo: 'comentario', texto: puente.comentarios[piezas.length % puente.comentarios.length] }, { tipo: 'nota', texto: puente.nota }])
  }

  return (
    <Escena lugar="bosque" alCasita={ctx.salir}>
      <svg className="puente-rio" viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden>
        <path d="M 0 180 Q 500 140 1000 180 L 1000 320 Q 500 280 0 320 Z" fill="#9ed9cc" />
        <path d="M 80 230 Q 300 210 520 236 M 420 270 Q 640 250 900 268" stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />
      </svg>
      <div className="puente-tablero">
        {[...Array(HUECOS)].map((_, i) => (
          <div key={i} className="puente-hueco">{piezas[i] && <PiezaDibujo p={piezas[i]} clase="aparece" />}</div>
        ))}
      </div>
      <div className="puente-roco" style={{ transform: cruza ? 'translateX(62vw)' : undefined }}>
        <Roco pose={cruza ? 'saludando' : piezas.length ? 'contenta' : 'escuchando'} tamano={190} />
      </div>
      <div className="puente-bandeja">
        {(['tronco', 'piedra', 'cuerda'] as Pieza[]).map((p) => (
          <Tocable key={p} etiqueta={p} alTocar={() => poner(p)}><PiezaDibujo p={p} /></Tocable>
        ))}
      </div>
    </Escena>
  )
}

function PiezaDibujo({ p, clase }: { p: Pieza; clase?: string }) {
  return (
    <svg viewBox="0 0 100 60" width={110} height={66} className={clase} aria-hidden>
      {p === 'tronco' && <><rect x={6} y={18} width={88} height={26} rx={13} fill="#b07a4f" /><ellipse cx={88} cy={31} rx={8} ry={13} fill="#d9a55b" /><path d="M 20 26 L 60 26" stroke="#8a5a36" strokeWidth={3} /></>}
      {p === 'piedra' && <><ellipse cx={50} cy={34} rx={40} ry={22} fill="#b9b2c4" /><ellipse cx={40} cy={28} rx={12} ry={6} fill="#d6d0de" /></>}
      {p === 'cuerda' && <path d="M 8 30 Q 20 14 32 30 T 56 30 T 80 30 T 96 30" stroke="#d9a55b" strokeWidth={8} fill="none" strokeLinecap="round" />}
    </svg>
  )
}

export const moduloPuente: ModuloJuego = {
  id: 'puente', nombre: 'Construimos un puente', lugar: 'bosque', niveles: [0, 1, 2, 3], enfoques: 'todos', pegatina: 'tronco', icono: 'puente', Componente: Puente,
}

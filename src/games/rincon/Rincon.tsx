import { useEffect, useMemo, useState } from 'react'
import { audio, PENTATONICA } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { rincon } from '../../content/juegos'
import { Escena } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const DURACION_MS = 90_000 // 1–2 minutos; sin contador visible

/** 18 · El Rincón Tranquilo: anochece, estrellas que se encienden, pompas lentas, todos se van a dormir. */
function Rincon({ ctx }: { ctx: ContextoJuego }) {
  const estrellas = useMemo(() => [...Array(14)].map((_, i) => ({ x: 8 + ((i * 53) % 84), y: 8 + ((i * 37) % 40), r: 22 + (i % 3) * 6 })), [])
  const [encendidas, setEncendidas] = useState<Set<number>>(new Set())
  const [suenio, setSuenio] = useState(false)

  useEffect(() => {
    ctx.proponer([{ tipo: 'leer', texto: rincon.inicio }, ...rincon.comentarios.map((t) => ({ tipo: 'comentario' as const, texto: t }))])
    const t1 = setTimeout(() => { setSuenio(true); ctx.proponer([{ tipo: 'leer', texto: rincon.despedida }]) }, DURACION_MS - 15000)
    const t2 = setTimeout(ctx.terminar, DURACION_MS)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const encender = (i: number) => {
    audio.nota(PENTATONICA[(i % 5) + 4], 0, 2, 0.25)
    setEncendidas((s) => new Set(s).add(i))
  }
  const pose = suenio ? 'sonolienta' : 'neutra'

  return (
    <Escena lugar="rincon" alCasita={ctx.terminar}>
      {estrellas.map((e, i) => (
        <button key={i} className={`rincon-estrella ${encendidas.has(i) ? 'on' : ''}`} style={{ left: `${e.x}%`, top: `${e.y}%`, width: e.r * 4, height: e.r * 4 }}
          aria-label="Estrella" onPointerDown={(ev) => ev.isPrimary && encender(i)}>
          <svg viewBox="0 0 100 100" aria-hidden><path d="M50 12 L60 38 L88 40 L66 58 L74 86 L50 70 L26 86 L34 58 L12 40 L40 38Z" /></svg>
        </button>
      ))}
      {[...Array(6)].map((_, i) => <span key={i} className="pompa" style={{ left: `${10 + i * 15}%`, animationDelay: `${i * 2.3}s` }} />)}
      <div className="rincon-amigos">
        <Lia pose={pose} tamano={150} /><Calma pose={pose} tamano={150} /><Roco pose={pose} tamano={170} /><Chispa pose={pose} tamano={140} />
      </div>
    </Escena>
  )
}

export const moduloRincon: ModuloJuego = {
  id: 'rincon', nombre: 'El Rincón Tranquilo', lugar: 'rincon', niveles: [0, 1, 2, 3, 4, 5], enfoques: 'todos', pegatina: 'luna', Componente: Rincon,
}

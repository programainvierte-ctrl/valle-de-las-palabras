import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { veoVeo as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena } from '../Escena'
import { delTema, fraseHallazgo, fraseHueco, fraseVeo, palabra, type Tema } from '../../content/vocabulario'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const TEMAS_JARDIN: Tema[] = ['granja', 'mundo', 'comida', 'juguetes', 'naturaleza', 'ropa', 'vehiculos', 'casa', 'calle']
const azar = <X,>(xs: X[]) => [...xs].sort(() => Math.random() - 0.5)
const SITIOS = [[16, 58], [34, 74], [52, 56], [70, 72], [86, 54], [26, 40], [62, 36], [80, 30]]

/** 3 · Veo, veo en el jardín: todo lo que toque es un hallazgo; no hay objeto «correcto». */
function VeoVeo({ ctx }: { ctx: ContextoJuego }) {
  // Cada vez, ocho cosas de un tema distinto del vocabulario.
  const COSAS = useMemo(() => azar(delTema(azar(TEMAS_JARDIN)[0])).slice(0, 8).map((p) => p.id), [])
  const orden = useMemo(() => azar(COSAS), [COSAS])
  const [hallados, setHallados] = useState<string[]>([])
  const fin = hallados.length >= COSAS.length
  const siguientePista = orden.find((c) => !hallados.includes(c))

  useEffect(() => {
    if (fin) { audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: T.final }]); const t = setTimeout(ctx.terminar, 5000); return () => clearTimeout(t) }
    const ultima = hallados.at(-1)
    ctx.proponer([
      ...(ultima ? [{ tipo: 'comentario' as const, texto: fraseHallazgo(palabra(ultima)!) }] : [{ tipo: 'leer' as const, texto: T.inicio }]),
      ...(siguientePista ? [ctx.nivel <= 1 ? { tipo: 'hueco' as const, texto: fraseHueco(palabra(siguientePista)!) } : { tipo: 'comentario' as const, texto: fraseVeo(palabra(siguientePista)!) }] : []),
    ])
  }, [hallados.length]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Escena lugar="castillo" alCasita={ctx.salir}>
      {COSAS.map((c, i) => {
        const visto = hallados.includes(c)
        return (
          <button key={c} className={`veo-cosa ${visto ? 'vista' : ''}`} style={{ left: `${SITIOS[i][0]}%`, top: `${SITIOS[i][1]}%` }} aria-label={palabra(c)?.nombre ?? c}
            onPointerDown={() => { if (visto) return; audio.celebracion(); setHallados((h) => (h.includes(c) ? h : [...h, c])) }}>
            <Dibujo id={c} tamano={110} />
            {!visto && <svg className="veo-mata" viewBox="0 0 100 60" aria-hidden><ellipse cx={50} cy={40} rx={52} ry={30} fill="#7aa75a" /><ellipse cx={30} cy={30} rx={24} ry={20} fill="#8db36b" /><ellipse cx={70} cy={28} rx={22} ry={18} fill="#5f8a45" /></svg>}
          </button>
        )
      })}
    </Escena>
  )
}

export const moduloVeoVeo: ModuloJuego = {
  id: 'veo-veo', nombre: 'Veo, veo en el jardín', lugar: 'castillo', niveles: [1, 2, 3], enfoques: 'todos', pegatina: 'flor', icono: 'flor', Componente: VeoVeo,
}

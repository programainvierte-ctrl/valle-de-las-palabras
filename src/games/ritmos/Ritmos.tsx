import { useEffect, useState } from 'react'
import { audio, PENTATONICA } from '../../audio/engine'
import { ritmos as T } from '../../content/juegos'
import { Calma } from '../../characters'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const NOTA_ESTRATEGIAS = 'Tarjeta de la logopeda: usadla como ella os ha enseñado, jugando y sin pedirle que hable de ninguna manera.'
type Animal = 'tortuga' | 'conejo' | 'pato'
const PASO: Record<Animal, number> = { tortuga: 6, conejo: 1.6, pato: 3 } // segundos por paseo

/**
 * 6 · Los animales del estanque (versión base de «lento y ligero»).
 * Ella imita con el cuerpo o elige quién se echa la siesta. No se habla de su habla.
 * Con logopeda, las tarjetas de habla de tortuga, autobús o avión: TODO(logopeda).
 */
function Ritmos({ ctx }: { ctx: ContextoJuego }) {
  const [paseando, setPaseando] = useState<Animal | null>(null)
  const [dormidos, setDormidos] = useState<Animal[]>([])
  const [vueltas, setVueltas] = useState(0)
  // Con logopeda (indirecto + interruptor): tarjetas de tortuga, autobús y avión con el texto que ella escriba. TODO(logopeda)
  const estrategias = ctx.enfoque === 'indirecto' && ctx.interruptores.estrategiasNina
  const tarjetas = (ctx.parametros.tarjetas as Record<string, string> | undefined) ?? {}
  const tarjetaLogopeda = (a: Animal) => {
    const t = estrategias ? (a === 'tortuga' ? tarjetas.tortuga : a === 'conejo' ? tarjetas.avion : tarjetas.autobus) : ''
    return t ? [{ tipo: 'objetivo' as const, texto: t }] : []
  }

  useEffect(() => { ctx.proponer([{ tipo: 'leer', texto: T.inicio }, { tipo: 'nota', texto: T.nota }]) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (vueltas >= 6) { ctx.proponer([{ tipo: 'eleccion', texto: T.siesta }]) } }, [vueltas]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (dormidos.length >= 1 && vueltas >= 6) { audio.celebracion(); const t = setTimeout(ctx.terminar, 4500); return () => clearTimeout(t) } }, [dormidos.length]) // eslint-disable-line react-hooks/exhaustive-deps

  const pasear = (a: Animal) => {
    if (vueltas >= 6) { setDormidos((d) => [...d, a]); return }
    setPaseando(a)
    ctx.proponer([{ tipo: 'comentario', texto: T[a] }, ...tarjetaLogopeda(a), { tipo: 'nota', texto: estrategias ? NOTA_ESTRATEGIAS : T.nota }])
    const notas = a === 'tortuga' ? [0, 2, 4] : a === 'conejo' ? [4, 5, 6, 7, 6, 5] : [2, 3, 2, 3]
    notas.forEach((n, i) => audio.nota(PENTATONICA[n], i * (PASO[a] / notas.length), 0.9, 0.25))
    setTimeout(() => { setPaseando(null); setVueltas((v) => v + 1) }, PASO[a] * 1000)
  }
  const animal = (a: Animal) => a === 'tortuga' ? <Calma pose={dormidos.includes(a) ? 'sonolienta' : 'contenta'} tamano={140} /> : <Dibujo id={a === 'conejo' ? 'gato' : 'pato'} tamano={120} />

  return (
    <Escena lugar="estanque" alCasita={ctx.terminar}>
      <div className="ritmos">
        {(['tortuga', 'conejo', 'pato'] as Animal[]).map((a) => (
          <Tocable key={a} etiqueta={a} alTocar={() => !paseando && pasear(a)} clase={`ritmo ${dormidos.includes(a) ? 'dormido' : ''}`}
            estilo={{ ['--paso' as string]: `${PASO[a]}s` }}>
            <span className={paseando === a ? `pasea pasea-${a}` : ''}>{animal(a)}</span>
          </Tocable>
        ))}
      </div>
    </Escena>
  )
}

export const moduloRitmos: ModuloJuego = {
  id: 'ritmos', nombre: T.nombre, lugar: 'estanque', niveles: [0, 1], enfoques: 'todos', pegatina: 'tortuga', icono: 'tortuga', Componente: Ritmos,
}

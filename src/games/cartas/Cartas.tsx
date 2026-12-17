import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { cartas as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const CARTAS = ['pato', 'miel', 'flor', 'estrella', 'agua', 'arbol', 'castillo', 'nube']
type Casa = 'lia' | 'calma' | 'roco' | 'chispa'

/** 11 · Las cartas de Chispa: llevar cada carta a una casa. Cualquier casa vale; el destinatario sorpresa también se alegra. */
function Cartas({ ctx }: { ctx: ContextoJuego }) {
  const mazo = useMemo(() => [...CARTAS].sort(() => Math.random() - 0.5).slice(0, 5), [])
  const [i, setI] = useState(0)
  const [contento, setContento] = useState<Casa | null>(null)
  const fin = i >= mazo.length
  const n = ctx.nombres

  useEffect(() => {
    if (fin) { audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: T.final }]); const t = setTimeout(ctx.terminar, 5000); return () => clearTimeout(t) }
    ctx.proponer([...(i === 0 ? [{ tipo: 'leer' as const, texto: T.inicio }] : []), { tipo: 'hueco', texto: T.hueco }])
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const entregar = (c: Casa) => {
    if (fin) return
    setContento(c)
    audio.celebracion()
    ctx.proponer([{ tipo: 'comentario', texto: T.entrega(n[c]) }])
    setTimeout(() => { setContento(null); setI((x) => x + 1) }, 2200)
  }
  const casa = (c: Casa, el: React.ReactNode) => <Tocable key={c} etiqueta={n[c]} alTocar={() => entregar(c)} clase="cartas-casa">{el}</Tocable>

  return (
    <Escena lugar="nubes" alCasita={ctx.terminar}>
      <div className="cartas-centro">
        <Chispa pose={contento ? 'contenta' : 'saludando'} tamano={170} />
        {!fin && <div className="cartas-carta aparece" key={i}><Dibujo id="carta" tamano={90} /><Dibujo id={mazo[i]} tamano={70} /></div>}
      </div>
      <div className="cartas-casas">
        {casa('lia', <Lia pose={contento === 'lia' ? 'contenta' : 'neutra'} tamano={120} />)}
        {casa('calma', <Calma pose={contento === 'calma' ? 'contenta' : 'neutra'} tamano={120} />)}
        {casa('roco', <Roco pose={contento === 'roco' ? 'contenta' : 'neutra'} tamano={130} />)}
      </div>
    </Escena>
  )
}

export const moduloCartas: ModuloJuego = {
  id: 'cartas', nombre: 'Las cartas de Chispa', lugar: 'nubes', niveles: [1, 2, 3], enfoques: 'todos', pegatina: 'carta', icono: 'carta', Componente: Cartas,
}

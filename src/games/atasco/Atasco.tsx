import { useEffect, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { atasco as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const CLAVE = 'valle-atasco-ultimo'
/** Se ofrece como mucho una vez por semana y nunca en un día difícil. */
export const atascoDisponible = (diaDificil: boolean) =>
  !diaDificil && Date.now() - Number(localStorage.getItem(CLAVE) ?? 0) > 7 * 86400000

/** 8 · A Roco se le atascó una palabra: cuento normalizador, narrado, sin imitar el atasco. */
function Atasco({ ctx }: { ctx: ContextoJuego }) {
  const [i, setI] = useState(0)
  const fin = i >= T.escenas.length
  useEffect(() => { localStorage.setItem(CLAVE, String(Date.now())) }, [])
  useEffect(() => {
    if (fin) { ctx.proponer([{ tipo: 'nota', texto: `Si quieres, para terminar: «${T.frasesOpcional}»` }]); const t = setTimeout(ctx.terminar, 8000); return () => clearTimeout(t) }
    ctx.proponer([{ tipo: 'leer', texto: T.escenas[i] }, { tipo: 'nota', texto: T.nota }])
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps
  const esperando = i === 2 || i === 3
  return (
    <Escena lugar="bosque" alCasita={ctx.terminar}>
      <div className="juego-fila">
        <div className="atasco-amigos"><Lia pose={esperando ? 'escuchando' : 'contenta'} tamano={140} /><Calma pose={esperando ? 'escuchando' : 'contenta'} tamano={140} /></div>
        <Tocable etiqueta="Seguir el cuento" alTocar={() => { if (i === 4) audio.celebracion(); setI((x) => x + 1) }}>
          <Roco pose={i === 4 || i === 5 ? 'contenta' : i === 2 ? 'escuchando' : 'neutra'} tamano={260} />
        </Tocable>
        <div className="atasco-amigos"><Chispa pose={esperando ? 'escuchando' : 'contenta'} tamano={120} />{i >= 1 && <Dibujo id={i >= 5 ? 'miel' : 'abeja'} tamano={90} />}</div>
      </div>
    </Escena>
  )
}

export const moduloAtasco: ModuloJuego = {
  id: 'atasco', nombre: 'A Roco se le atascó una palabra', lugar: 'bosque', niveles: [0, 1, 2], enfoques: 'todos', pegatina: 'oso', icono: 'oso', Componente: Atasco,
}

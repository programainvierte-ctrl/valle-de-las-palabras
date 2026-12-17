import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { tienda as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import { conArticulo, delTema, palabra, type Tema } from '../../content/vocabulario'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const TEMAS_TIENDA: Tema[] = ['comida', 'juguetes', 'ropa']

/** 13 · La tiendecita: ella decide qué se vende. Uno vende, la otra compra, y se cambian. Monedas de conchas. */
function Tienda({ ctx }: { ctx: ContextoJuego }) {
  // Seis productos de un tema (comida, juguetes o ropa), distintos cada vez.
  const PRODUCTOS = useMemo(() => [...delTema(TEMAS_TIENDA[Math.floor(Math.random() * TEMAS_TIENDA.length)])].sort(() => Math.random() - 0.5).slice(0, 6).map((x) => x.id), [])
  const [puesto, setPuesto] = useState<string[]>([])
  const [cesta, setCesta] = useState<string[]>([])
  const [conchas, setConchas] = useState(0)
  const [vende, setVende] = useState<'nina' | 'adulto'>('nina')
  useEffect(() => { ctx.proponer([{ tipo: 'leer', texto: T.inicio }, ...(ctx.invitado ? [{ tipo: 'comentario' as const, texto: T.invitado }] : [])]) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const poner = (p: string) => { setPuesto((x) => (x.includes(p) ? x : [...x, p])); ctx.proponer([{ tipo: 'comentario', texto: T.pedir(conArticulo(palabra(p)!)) }, ...(puesto.length >= 1 && !puesto.includes(p) ? [{ tipo: 'eleccion' as const, texto: T.elegir(conArticulo(palabra(puesto[puesto.length - 1])!), conArticulo(palabra(p)!)) }] : [])]) }
  const comprar = (p: string) => { setPuesto((x) => x.filter((y) => y !== p)); setCesta((c) => [...c, p]); ctx.proponer([{ tipo: 'comentario', texto: T.pagar }]) }
  const pagar = () => { setConchas((c) => c + 1); audio.nota(659.25, 0, 1, 0.3) }
  const cambiar = () => { setVende((v) => (v === 'nina' ? 'adulto' : 'nina')); ctx.proponer([{ tipo: 'comentario', texto: T.cambio }]) }
  const cerrar = () => { audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: T.final }]); setTimeout(ctx.terminar, 4000) }

  return (
    <Escena lugar="plaza" alCasita={ctx.salir}>
      <div className="tienda-puesto">
        <svg viewBox="0 0 600 120" className="tienda-toldo" aria-hidden>{[...Array(8)].map((_, i) => <path key={i} d={`M${i * 75} 0 h75 v80 q-37 30 -75 0z`} fill={i % 2 ? '#fff' : '#f4a6c0'} />)}</svg>
        <div className="tienda-mostrador">{puesto.map((p) => <Tocable key={p} etiqueta={p} alTocar={() => comprar(p)} clase="aparece"><Dibujo id={p} tamano={80} /></Tocable>)}</div>
      </div>
      <div className="tienda-productos">{PRODUCTOS.map((p) => <Tocable key={p} etiqueta={p} alTocar={() => poner(p)}><Dibujo id={p} tamano={64} /></Tocable>)}</div>
      <div className="tienda-lado">
        <Tocable etiqueta="Concha" alTocar={pagar}><svg viewBox="0 0 100 90" width={70} height={64}><path d="M50 84 L10 30 Q50 -6 90 30 Z" fill="#fbd9e5" stroke="#d96f98" strokeWidth={3} /></svg></Tocable>
        <span className="tienda-conchas">{[...Array(Math.min(conchas, 12))].map((_, i) => <i key={i} />)}</span>
        <div className="tienda-cesta">{cesta.slice(-4).map((c, i) => <Dibujo key={i} id={c} tamano={40} />)}</div>
        <Tocable etiqueta="Cambiamos" alTocar={cambiar}><svg viewBox="0 0 100 100" width={70} height={70}><path d="M20 40 a30 30 0 0 1 56 -10 l8 -8 v26 h-26 l9 -9 a18 18 0 0 0 -33 7z M80 60 a30 30 0 0 1 -56 10 l-8 8 v-26 h26 l-9 9 a18 18 0 0 0 33 -7z" fill={vende === 'nina' ? '#d96f98' : '#8db36b'} /></svg></Tocable>
        <Tocable etiqueta="Cerrar la tienda" alTocar={cerrar}><Dibujo id="luna" tamano={64} /></Tocable>
      </div>
    </Escena>
  )
}

export const moduloTienda: ModuloJuego = {
  id: 'tienda', nombre: 'La tiendecita', lugar: 'plaza', niveles: [2, 3, 4, 5], enfoques: 'todos', pegatina: 'pan', icono: 'tienda', Componente: Tienda,
}

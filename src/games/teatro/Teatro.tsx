import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { teatro as T } from '../../content/juegos'
import { Escena, Tocable } from '../Escena'
import { ELECCIONES } from '../../content/vocabulario'
import { Dibujo } from '../Dibujos'
import type { ContextoJuego, ModuloJuego } from '../tipos'

type Marioneta = 'lia' | 'calma' | 'roco' | 'chispa'
const FONDOS = ['linear-gradient(#c9ddb0, #8db36b)', 'linear-gradient(#fde6ef, #f4a6c0)', 'linear-gradient(#bfe3f7, #fde3cf)']

/** 15 · El teatrillo: cada uno mueve su marioneta y habla por ella. Sin guion. */
function Teatro({ ctx }: { ctx: ContextoJuego }) {
  const [abierto, setAbierto] = useState(false)
  const [escena, setEscena] = useState<Marioneta[]>([])
  const [fondo, setFondo] = useState(0)
  const [bote, setBote] = useState<Marioneta | null>(null)
  // Dos cosas a la vista para elegir qué entra en la función: ella decide, y lo que no elige también vale.
  const parejas = useMemo(() => [...ELECCIONES].sort(() => Math.random() - 0.5), [])
  const [n, setN] = useState(0)
  const [atrezo, setAtrezo] = useState<string[]>([])
  const pareja = parejas[n % parejas.length]
  const elegir = (id: string) => { audio.toque(); setAtrezo((a) => [...a.slice(-2), id]); setN((x) => x + 1) }
  useEffect(() => { if (abierto) ctx.proponer([{ tipo: 'eleccion', texto: pareja.texto }, { tipo: 'nota', texto: T.nota }]) }, [abierto, n]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { ctx.proponer([{ tipo: 'leer', texto: T.inicio }, { tipo: 'nota', texto: T.nota }, ...T.comentarios.map((t) => ({ tipo: 'comentario' as const, texto: t }))]) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const sacar = (m: Marioneta) => setEscena((e) => (e.includes(m) ? e.filter((x) => x !== m) : [...e.slice(-1), m]))
  const dibujo = (m: Marioneta, t: number) => ({ lia: <Lia pose={bote === m ? 'contenta' : 'neutra'} tamano={t} />, calma: <Calma pose={bote === m ? 'contenta' : 'neutra'} tamano={t} />, roco: <Roco pose={bote === m ? 'contenta' : 'neutra'} tamano={t} />, chispa: <Chispa pose={bote === m ? 'contenta' : 'neutra'} tamano={t} /> })[m]
  return (
    <Escena lugar="plaza" alCasita={ctx.salir}>
      <div className="teatro">
        <div className="teatro-escenario" style={{ background: FONDOS[fondo] }}>
          {escena.map((m) => <Tocable key={m} etiqueta={m} alTocar={() => { setBote(m); setTimeout(() => setBote(null), 800) }} clase={`teatro-marioneta ${bote === m ? 'celebra' : ''}`}>{dibujo(m, 190)}</Tocable>)}
          <div className="teatro-atrezo">{atrezo.map((a, i) => <span key={`${a}-${i}`} className="aparece"><Dibujo id={a} tamano={84} /></span>)}</div>
          <div className={`telon izq ${abierto ? 'abierto' : ''}`} /><div className={`telon der ${abierto ? 'abierto' : ''}`} />
          {!abierto && <Tocable etiqueta="Abrir el telón" alTocar={() => { setAbierto(true); audio.celebracion() }} clase="teatro-abrir"><span style={{ fontSize: 48 }}>★</span></Tocable>}
        </div>
        {abierto && (
          <div className="teatro-eleccion">
            {[pareja.a, pareja.b].map((x) => <Tocable key={x.id} etiqueta={x.nombre} alTocar={() => elegir(x.id)}><Dibujo id={x.id} tamano={70} /></Tocable>)}
          </div>
        )}
        <div className="teatro-caja">
          {(['lia', 'calma', 'roco', 'chispa'] as Marioneta[]).map((m) => <Tocable key={m} etiqueta={m} alTocar={() => sacar(m)} clase={escena.includes(m) ? 'fuera' : ''}>{dibujo(m, 80)}</Tocable>)}
          <Tocable etiqueta="Cambiar el decorado" alTocar={() => setFondo((f) => (f + 1) % FONDOS.length)}><span className="teatro-decorado" style={{ background: FONDOS[(fondo + 1) % FONDOS.length] }} /></Tocable>
          <Tocable etiqueta="Fin de la función" alTocar={() => { setAbierto(false); setTimeout(ctx.terminar, 2500) }}><span style={{ fontSize: 40 }}>♥</span></Tocable>
        </div>
      </div>
    </Escena>
  )
}

export const moduloTeatro: ModuloJuego = {
  id: 'teatro', nombre: 'El teatrillo', lugar: 'plaza', niveles: [3, 4, 5], enfoques: 'todos', pegatina: 'estrella', icono: 'circo', Componente: Teatro,
}

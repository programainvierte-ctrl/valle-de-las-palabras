import { useEffect, useRef, useState } from 'react'
import { audio } from '../../audio/engine'
import { compas as T } from '../../content/juegos'
import { Bip } from '../../characters'
import { db, hoy } from '../../data/db'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'
import './compas.css'

/** Suma una práctica de Westmead al día de hoy. */
export async function sumarPractica(): Promise<void> {
  const f = hoy()
  const p = await db.practicas.get(f)
  await db.practicas.put({ fecha: f, practicas: (p?.practicas ?? 0) + 1, avisos: p?.avisos ?? 0 })
}

/**
 * 12 · Bip habla a compás (enfoque Westmead, o cualquier enfoque «con logopeda» si ella lo indica y se enciende su interruptor). Tres escalones que abre la logopeda:
 * imitar frases cortas, responder a dibujos y charlar. Pulso visual suave que se puede apagar.
 * Al terminar suma una práctica del día.
 */
function Compas({ ctx }: { ctx: ContextoJuego }) {
  const escalon = Math.min(3, Math.max(1, Number(ctx.parametros.escalonCompas ?? 1)))
  const pulso = ctx.parametros.pulsoCompas !== false
  const [i, setI] = useState(0)
  const [girando, setGirando] = useState(false)
  const contada = useRef(false)
  const total = 6

  const proponer = (n: number) => {
    const elogio = n > 0 && n % 3 === 0 ? [{ tipo: 'elogio' as const, texto: T.elogio }] : []
    if (escalon === 1) ctx.proponer([{ tipo: 'leer', texto: T.imitar[n % T.imitar.length] }, ...elogio, { tipo: 'nota', texto: T.nota }])
    else if (escalon === 2) ctx.proponer([{ tipo: 'hueco', texto: T.dibujos[n % T.dibujos.length].frase }, ...elogio, { tipo: 'nota', texto: T.nota }])
    else ctx.proponer([{ tipo: 'comentario', texto: T.temas[n % T.temas.length] }, ...elogio, { tipo: 'nota', texto: T.nota }])
  }
  useEffect(() => { ctx.proponer([{ tipo: 'leer', texto: T.inicio }, { tipo: 'nota', texto: T.nota }]) }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const terminar = async () => {
    if (!contada.current && i > 0) { contada.current = true; await sumarPractica() }
    ctx.terminar()
  }
  const cuerda = () => {
    audio.toque()
    setGirando(true); window.setTimeout(() => setGirando(false), 1200)
    if (i >= total) { ctx.proponer([{ tipo: 'leer', texto: T.fin }]); window.setTimeout(terminar, 3500); return }
    proponer(i); setI(i + 1)
  }
  const dibujo = escalon === 2 && i > 0 ? T.dibujos[(i - 1) % T.dibujos.length].id : null

  return (
    <Escena lugar="plaza" alCasita={terminar}>
      <div className="compas">
        <Tocable etiqueta="Dar cuerda a Bip" alTocar={cuerda}><Bip tamano={260} girando={girando} /></Tocable>
        {dibujo && <div className="compas-dibujo aparece" key={i}><Dibujo id={dibujo} tamano={170} /></div>}
      </div>
      {pulso && i > 0 && <div className="compas-pulso" aria-hidden>{[0, 1, 2, 3].map((k) => <span key={k} style={{ animationDelay: `${k * 0.4}s` }} />)}</div>}
    </Escena>
  )
}

export const moduloCompas: ModuloJuego = {
  id: 'compas', nombre: T.nombre, lugar: 'plaza', niveles: [1, 2, 3, 4, 5], enfoques: ['westmead', 'indirecto', 'lidcombe'], interruptor: 'compas', sinInterruptorEn: ['westmead'], pegatina: 'estrella', icono: 'estrella', Componente: Compas,
}

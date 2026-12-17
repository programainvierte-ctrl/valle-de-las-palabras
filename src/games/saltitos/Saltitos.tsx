import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { saltitos } from '../../content/juegos'
import { Dibujo, DIBUJOS_DISPONIBLES } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

/**
 * 17 · Palabras a saltitos. SOLO con logopeda (cualquier enfoque «con logopeda» confirmado + su interruptor).
 * La marioneta (Roco) dice palabras a saltitos a propósito, con cara de diversión; los amigos esperan con calma.
 * El adulto lo hace primero; ella se suma solo si quiere. Cómo se hacen los atascos lo decide la logopeda.
 */
function Saltitos({ ctx }: { ctx: ContextoJuego }) {
  const cartas = useMemo(() => saltitos.palabras.filter((p) => DIBUJOS_DISPONIBLES.includes(dibujoDe(p))).sort(() => Math.random() - 0.5).slice(0, 6), [])
  const [actual, setActual] = useState<string | null>(null)
  const [hechas, setHechas] = useState<string[]>([])
  const roco = ctx.nombres.roco

  useEffect(() => {
    ctx.proponer([{ tipo: 'leer', texto: saltitos.inicio(roco) }, { tipo: 'nota', texto: saltitos.nota }])
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = (p: string) => {
    setActual(p)
    ctx.proponer([
      { tipo: 'nota', texto: saltitos.turnoAdulto(p) },
      { tipo: 'nota', texto: saltitos.reaccion },
      { tipo: 'leer', texto: saltitos.normalizar },
      { tipo: 'nota', texto: saltitos.nota },
    ])
  }
  const listo = () => {
    if (!actual) return
    audio.celebracion()
    setHechas((h) => [...h, actual])
    setActual(null)
    if (hechas.length + 1 >= cartas.length) setTimeout(ctx.terminar, 2500)
  }

  return (
    <Escena lugar="bosque" alCasita={ctx.salir}>
      <div className="saltitos">
        <div className="saltitos-amigos"><Lia pose="escuchando" tamano={130} /><Calma pose="escuchando" tamano={130} /></div>
        <Tocable etiqueta="Roco" alTocar={listo} clase={`saltitos-roco ${actual ? 'brinca' : ''}`}>
          <Roco pose={actual ? 'contenta' : 'saludando'} tamano={210} />
          {actual && <div className="saltitos-carta aparece"><Dibujo id={dibujoDe(actual)} tamano={90} /></div>}
        </Tocable>
        <div className="saltitos-amigos"><Chispa pose="escuchando" tamano={120} /></div>
      </div>
      <div className="saltitos-cartas">
        {cartas.filter((c) => !hechas.includes(c)).map((c) => (
          <Tocable key={c} etiqueta={c} alTocar={() => elegir(c)}><Dibujo id={dibujoDe(c)} tamano={78} /></Tocable>
        ))}
      </div>
    </Escena>
  )
}

const dibujoDe = (p: string) => ({ 'mamá': 'mama', 'papá': 'papa' } as Record<string, string>)[p] ?? p

export const moduloSaltitos: ModuloJuego = {
  id: 'saltitos', nombre: 'Palabras a saltitos', lugar: 'bosque', niveles: [0, 1, 2, 3], enfoques: ['indirecto', 'lidcombe', 'westmead'], interruptor: 'saltitos', pegatina: 'muelle', icono: 'osito', Componente: Saltitos,
}

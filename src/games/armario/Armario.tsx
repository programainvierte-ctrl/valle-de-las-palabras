import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Lia } from '../../characters'
import { armario, PARES_ARMARIO, type Prenda } from '../../content/juegos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'
import { PrendaPuesta, PrendaSola } from './Prendas'

const RONDAS = 6

/** 1 · El armario de Lía: elegir entre dos prendas. Tocar basta; decirlo es un extra. */
function Armario({ ctx }: { ctx: ContextoJuego }) {
  const pares = useMemo(() => [...PARES_ARMARIO].sort(() => Math.random() - 0.5).slice(0, RONDAS), [])
  const [ronda, setRonda] = useState(0)
  const [puesto, setPuesto] = useState<Record<string, Prenda>>({})
  const [ultima, setUltima] = useState<Prenda | null>(null)
  const [giro, setGiro] = useState(0)
  const lia = ctx.nombres.lia
  const fin = ronda >= RONDAS
  const par = pares[ronda]

  useEffect(() => {
    if (fin) {
      ctx.proponer([{ tipo: 'leer', texto: armario.final(lia) }])
      const t = window.setTimeout(ctx.terminar, 6000)
      return () => clearTimeout(t)
    }
    const base = ronda === 0 ? [{ tipo: 'leer' as const, texto: armario.inicio(lia) }] : []
    const comentario = ultima ? [{ tipo: 'comentario' as const, texto: armario.comentario(ultima) }] : []
    ctx.proponer(ctx.nivel <= 1
      ? [...base, ...comentario, { tipo: 'comentario', texto: `Mira · ${par[0].nombre} · y ${par[1].nombre}.` }]
      : [...base, ...comentario, { tipo: 'eleccion', texto: armario.eleccion(par[0], par[1]) }])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ronda, fin])

  useEffect(() => { if (ctx.celebrar) setGiro((g) => g + 1) }, [ctx.celebrar])

  const elegir = (p: Prenda) => {
    setPuesto((x) => ({ ...x, [p.parte]: p }))
    setUltima(p)
    setGiro((g) => g + 1)
    audio.celebracion()
    window.setTimeout(() => setRonda((r) => r + 1), 1600)
  }

  return (
    <Escena lugar="castillo" alCasita={ctx.salir}>
      <div className="juego-fila">
        {!fin && par && <Tocable etiqueta={par[0].nombre} alTocar={() => elegir(par[0])} clase="aparece" key={par[0].id}><PrendaSola p={par[0]} /></Tocable>}
        <div key={giro} className="celebra" style={{ transition: 'transform 3s', transform: fin ? 'translateX(60vw)' : undefined }}>
          <Lia pose={fin ? 'saludando' : ultima ? 'contenta' : 'escuchando'} tamano={320}
            capa={puesto.cuerpo?.color} botas={puesto.pies?.color}>
            {Object.values(puesto).map((p) => <PrendaPuesta key={p.parte} p={p} />)}
          </Lia>
        </div>
        {!fin && par && <Tocable etiqueta={par[1].nombre} alTocar={() => elegir(par[1])} clase="aparece" key={par[1].id}><PrendaSola p={par[1]} /></Tocable>}
      </div>
    </Escena>
  )
}

export const moduloArmario: ModuloJuego = {
  id: 'armario', nombre: 'El armario de Lía', lugar: 'castillo', niveles: [1, 2, 3], enfoques: 'todos', pegatina: 'corona', icono: 'sombrero', Componente: Armario,
}

import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Chispa, Roco } from '../../characters'
import { MISIONES, misiones as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

/** 16 · Misiones fuera de la pantalla: la tablet espera, con Roco aguardando. Sin tiempo límite. */
function Misiones({ ctx }: { ctx: ContextoJuego }) {
  const mision = useMemo(() => MISIONES[Math.floor(Math.random() * MISIONES.length)], [])
  const [paso, setPaso] = useState<'carta' | 'espera' | 'vuelta'>('carta')
  useEffect(() => {
    ctx.proponer(paso === 'carta' ? [{ tipo: 'leer', texto: mision }] : paso === 'espera' ? [{ tipo: 'leer', texto: T.espera }, { tipo: 'nota', texto: T.nota }] : [{ tipo: 'comentario', texto: T.vuelta }])
  }, [paso]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <Escena lugar="plaza" alCasita={ctx.terminar} estilo={paso === 'espera' ? { filter: 'brightness(0.75)' } : undefined}>
      {paso === 'carta' && (
        <div className="juego-fila">
          <Chispa pose="saludando" tamano={200} />
          <Tocable etiqueta="Abrir la carta" alTocar={() => setPaso('espera')} clase="aparece"><Dibujo id="carta" tamano={180} /></Tocable>
        </div>
      )}
      {paso !== 'carta' && (
        <Tocable etiqueta="Roco" alTocar={() => { if (paso === 'espera') { setPaso('vuelta'); audio.celebracion(); setTimeout(ctx.terminar, 6000) } }} clase={paso === 'vuelta' ? 'celebra' : ''}>
          <Roco pose={paso === 'vuelta' ? 'contenta' : 'escuchando'} tamano={300} />
        </Tocable>
      )}
    </Escena>
  )
}

export const moduloMisiones: ModuloJuego = {
  id: 'misiones', nombre: 'Misiones fuera de la pantalla', lugar: 'plaza', niveles: [0, 1, 2, 3, 4, 5], enfoques: 'todos', pegatina: 'casa', icono: 'carta', Componente: Misiones,
}

import { useEffect, useMemo, useState } from 'react'
import { audio, PENTATONICA } from '../../audio/engine'
import { Chispa } from '../../characters'
import { CANCIONES } from '../../content/canciones'
import { canta } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

/** 10 · Canta con Chispa: primero canta el adulto, luego los dos juntos. Tempo tranquilo, siempre igual. */
function Canta({ ctx }: { ctx: ContextoJuego }) {
  const cancion = useMemo(() => CANCIONES[Math.floor(Math.random() * CANCIONES.length)], [])
  const [verso, setVerso] = useState(0)
  const [acabando, setAcabando] = useState(false)

  useEffect(() => {
    ctx.proponer([
      { tipo: 'nota', texto: `«${cancion.titulo}». ${canta.inicio}` },
      ...cancion.versos.map((v) => ({ tipo: 'leer' as const, texto: v.texto })),
      ...cancion.versos.map((v) => ({ tipo: 'nota' as const, texto: `Gesto: ${v.gesto}.` })),
      { tipo: 'nota', texto: canta.eco },
    ])
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  /** Campanita musical: suena un verso de la melodía, a ritmo pausado (0,45 s por nota). */
  const sonarVerso = () => {
    const m = cancion.melodia[verso % cancion.melodia.length]
    m.forEach((n, k) => audio.nota(PENTATONICA[n + 2], k * 0.45, 1.1, 0.32))
    setVerso((v) => v + 1)
  }

  return (
    <Escena lugar="nubes" alCasita={ctx.salir}>
      <div className="canta">
        <Tocable etiqueta="Sonar la melodía" alTocar={sonarVerso} clase="canta-campana">
          <svg viewBox="0 0 100 100" width={110} height={110} aria-hidden>
            <path d="M50 14 Q24 18 24 52 L18 68 L82 68 L76 52 Q76 18 50 14Z" fill="#f7dc7a" /><circle cx={50} cy={76} r={8} fill="#d9a55b" />
            <path d="M80 20 q10 6 6 18 M88 12 q16 10 8 30" stroke="#f4a6c0" strokeWidth={4} fill="none" strokeLinecap="round" />
          </svg>
        </Tocable>
        <div className="canta-chispa" style={{ transform: `translateY(${Math.sin(verso) * 24}px) rotate(${(verso % 2) * 8 - 4}deg)` }}>
          <Chispa pose={acabando ? 'orgullosa' : verso ? 'contenta' : 'saludando'} tamano={300} />
          <svg className="canta-estela" viewBox="0 0 300 60" width={300} height={60} aria-hidden>
            {[...Array(Math.min(verso, 8))].map((_, k) => <circle key={k} cx={280 - k * 34} cy={30 + Math.sin(k) * 12} r={6 - k * 0.5} fill="#f7dc7a" opacity={1 - k * 0.1} />)}
          </svg>
        </div>
        <Tocable etiqueta="Terminar la canción" alTocar={() => { if (acabando) return; setAcabando(true); audio.celebracion(); setTimeout(ctx.terminar, 2600) }}>
          <Dibujo id="estrella" tamano={110} />
        </Tocable>
      </div>
    </Escena>
  )
}

export const moduloCanta: ModuloJuego = {
  id: 'canta', nombre: 'Canta con Chispa', lugar: 'nubes', niveles: [0, 1, 2], enfoques: 'todos', pegatina: 'nota', icono: 'campana', Componente: Canta,
}

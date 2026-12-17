import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { merienda as T } from '../../content/juegos'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import { conArticulo, ELECCIONES, palabra } from '../../content/vocabulario'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const PAREJAS_COMIDA = ELECCIONES.filter((e) => e.a.tema === 'comida')
const AMIGOS = ['lia', 'calma', 'roco', 'chispa'] as const

/** 2 · La merienda del castillo: por turnos; la cuchara marca de quién es el turno. El de ella no caduca nunca. */
function Merienda({ ctx }: { ctx: ContextoJuego }) {
  // En la bandeja, dos parejas de comida: así las preguntas de elección son siempre entre cosas que se ven.
  const parejas = useMemo(() => [...PAREJAS_COMIDA].sort(() => Math.random() - 0.5).slice(0, 2), [])
  const COMIDA = useMemo(() => parejas.flatMap((e) => [e.a.id, e.b.id]), [parejas])
  const [servido, setServido] = useState<Record<string, string[]>>({})
  const [turnoNina, setTurnoNina] = useState(false)
  const total = Object.values(servido).flat().length
  const objetivo = AMIGOS.length * 2
  const fin = total >= objetivo

  useEffect(() => {
    if (fin) { audio.celebracion(); ctx.proponer([{ tipo: 'leer', texto: T.final }]); const t = setTimeout(ctx.terminar, 6000); return () => clearTimeout(t) }
    ctx.proponer(turnoNina ? [{ tipo: 'nota', texto: T.turnoNina }, ...(ctx.nivel >= 1 ? [{ tipo: 'eleccion' as const, texto: parejas[(total >> 1) % 2].texto }] : [])] : [...(total === 0 ? [{ tipo: 'leer' as const, texto: T.inicio }] : []), { tipo: 'comentario', texto: T.sirvo(conArticulo(palabra(COMIDA[(total / 2) % COMIDA.length])!)) }, ...(ctx.invitado ? [{ tipo: 'eleccion' as const, texto: T.invitado }] : [])])
  }, [turnoNina, fin]) // eslint-disable-line react-hooks/exhaustive-deps

  const servir = (comida: string) => {
    if (fin) return
    const amigo = AMIGOS[Math.floor(total / 2) % AMIGOS.length]
    setServido((s) => ({ ...s, [amigo]: [...(s[amigo] ?? []), comida] }))
    setTurnoNina((t) => !t)
  }
  const personaje = { lia: <Lia pose="contenta" tamano={120} />, calma: <Calma pose="contenta" tamano={120} />, roco: <Roco pose="contenta" tamano={130} />, chispa: <Chispa pose="contenta" tamano={110} /> }

  return (
    <Escena lugar="castillo" alCasita={ctx.salir}>
      <div className="merienda-mesa">
        {AMIGOS.map((a) => (
          <div key={a} className="merienda-sitio">
            {personaje[a]}
            <div className="merienda-plato">{(servido[a] ?? []).map((c, i) => <span key={i} className="aparece"><Dibujo id={c} tamano={46} /></span>)}</div>
          </div>
        ))}
      </div>
      <div className={`merienda-cuchara ${turnoNina ? 'nina' : 'adulto'}`} aria-hidden>
        <svg viewBox="0 0 120 40" width={140} height={46}><ellipse cx={24} cy={20} rx={20} ry={14} fill="#d9a55b" /><rect x={40} y={16} width={74} height={8} rx={4} fill="#b07a4f" /></svg>
      </div>
      <div className="merienda-bandeja">
        {COMIDA.map((c) => <Tocable key={c} etiqueta={palabra(c)?.nombre ?? c} alTocar={() => servir(c)}><Dibujo id={c} tamano={84} /></Tocable>)}
      </div>
    </Escena>
  )
}

export const moduloMerienda: ModuloJuego = {
  id: 'merienda', nombre: 'La merienda del castillo', lugar: 'castillo', niveles: [0, 1, 2, 3], enfoques: 'todos', pegatina: 'pan', icono: 'tarta', Componente: Merienda,
}

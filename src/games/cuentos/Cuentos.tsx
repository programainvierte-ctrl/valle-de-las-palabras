import { useEffect, useMemo, useState } from 'react'
import { audio } from '../../audio/engine'
import { Calma } from '../../characters'
import { CUENTOS, type Escena as EscenaCuento } from '../../content/cuentos'
import { cronograma, trocear } from '../../coach/silabas'
import { Dibujo } from '../Dibujos'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const ESPERA_HUECO_MS = 9000 // espera larga; luego Calma lo completa sin comentario

const duracionLectura = (t: string) => { const c = cronograma(trocear(t)); return (c.at(-1) ?? 0) + 1500 }

/** 4 · Los cuentos de Calma: el adulto lee con el marcador; ella completa o decide. */
function Cuentos({ ctx }: { ctx: ContextoJuego }) {
  const cuento = useMemo(() => CUENTOS[Math.floor(Math.random() * CUENTOS.length)], [])
  const [i, setI] = useState(0)
  const [sigue, setSigue] = useState<{ texto: string; dibujo: string } | null>(null)
  const [listo, setListo] = useState(false)
  const [completado, setCompletado] = useState(false)
  const escena: EscenaCuento | undefined = cuento.escenas[i]
  const fin = i >= cuento.escenas.length
  const recuerdo = ctx.nivel >= 4
  const laminas = cuento.escenas.filter((e) => e.tipo !== 'eleccion').map((e) => (e as { dibujo: string }).dibujo)
  const tres = [laminas[0], laminas[Math.floor(laminas.length / 2)], laminas[laminas.length - 1]]

  useEffect(() => {
    setListo(false); setCompletado(false)
    if (fin) {
      // En N4 (varias frases) se quedan a la vista tres láminas por si quiere contarlo ella; nadie se lo pide.
      ctx.proponer([{ tipo: 'leer', texto: 'Y colorín colorado · este cuento · se ha acabado.' }, ...(recuerdo ? [{ tipo: 'nota' as const, texto: 'Si le apetece, que te cuente ella el cuento con los dibujos. Tú escucha y asiente. Toca un dibujo para terminar.' }] : [])])
      if (recuerdo) return
      const t = setTimeout(ctx.terminar, 7000); return () => clearTimeout(t)
    }
    const texto = sigue?.texto ?? escena!.texto
    ctx.proponer([
      { tipo: 'leer', texto },
      ...(escena!.tipo === 'hueco' && !sigue ? [{ tipo: 'nota' as const, texto: 'En el hueco · mírala y espera.' }] : []),
    ])
    const t1 = setTimeout(() => setListo(true), duracionLectura(texto))
    const t2 = escena!.tipo === 'hueco' && !sigue ? setTimeout(() => setCompletado(true), duracionLectura(texto) + ESPERA_HUECO_MS) : undefined
    return () => { clearTimeout(t1); if (t2) clearTimeout(t2) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, sigue, fin])

  useEffect(() => {
    if (completado && escena?.tipo === 'hueco') ctx.proponer([{ tipo: 'leer', texto: `${escena.respuesta.charAt(0).toUpperCase()}${escena.respuesta.slice(1)}.` }])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [completado])

  const avanzar = () => { setSigue(null); setI((x) => x + 1) }

  return (
    <Escena lugar="estanque" alCasita={ctx.salir}>
      <div className="cuento">
        <div className="cuento-calma"><Calma pose={escena?.tipo === 'hueco' && !completado ? 'escuchando' : fin ? 'sonolienta' : 'neutra'} tamano={200} /></div>
        {fin && recuerdo && (
          <div className="juego-fila aparece">
            {tres.map((d, k) => <Tocable key={k} etiqueta="Terminar el cuento" alTocar={ctx.terminar}><Dibujo id={d} tamano={150} /></Tocable>)}
          </div>
        )}
        {!fin && escena && (
          <div className="cuento-lamina aparece" key={`${i}-${sigue?.dibujo ?? ''}`}>
            {escena.tipo === 'eleccion' && !sigue ? (
              <div className="juego-fila">
                {escena.opciones.map((o) => (
                  <Tocable key={o.etiqueta} etiqueta={o.etiqueta} alTocar={() => { audio.celebracion(); setSigue({ texto: o.sigue, dibujo: o.dibujo }) }}>
                    <Dibujo id={o.dibujo} tamano={180} />
                  </Tocable>
                ))}
              </div>
            ) : (
              <Tocable etiqueta="Seguir el cuento" clase={`lamina ${listo || completado ? 'brilla' : ''}`} alTocar={() => (escena.tipo === 'hueco' && !completado ? setCompletado(true) : avanzar())}>
                <Dibujo id={sigue?.dibujo ?? ("dibujo" in escena ? escena.dibujo : "estrella")} tamano={260} />
              </Tocable>
            )}
          </div>
        )}
      </div>
    </Escena>
  )
}

export const moduloCuentos: ModuloJuego = {
  id: 'cuentos', nombre: 'Los cuentos de Calma', lugar: 'estanque', niveles: [1, 2, 3, 4], enfoques: 'todos', pegatina: 'nenufar', icono: 'libro', Componente: Cuentos,
}

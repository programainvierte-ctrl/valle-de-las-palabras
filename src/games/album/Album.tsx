import { useEffect, useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { album as T } from '../../content/juegos'
import { db } from '../../data/db'
import { Calma, Chispa, Lia, Roco } from '../../characters'
import { Escena, Tocable } from '../Escena'
import type { ContextoJuego, ModuloJuego } from '../tipos'

const MARCOS = ['#f4a6c0', '#8db36b', '#f7dc7a', '#c9b3e6']

/** 14 · El álbum: fotos que añaden los adultos, una a una, con marcos. Nunca salen del iPad. */
function Album({ ctx }: { ctx: ContextoJuego }) {
  const fotos = useLiveQuery(() => db.fotos.where('tipo').anyOf('album', 'invitado').toArray(), [])
  const urls = useMemo(() => (fotos ?? []).map((f) => URL.createObjectURL(f.blob)), [fotos])
  useEffect(() => () => urls.forEach(URL.revokeObjectURL), [urls])
  const [i, setI] = useState(0)
  useEffect(() => {
    if (fotos === undefined) return
    ctx.proponer(fotos.length ? [{ tipo: 'leer', texto: T.inicio }, { tipo: 'comentario', texto: T.comentarios[i % T.comentarios.length] }] : [{ tipo: 'nota', texto: T.sinFotos }])
  }, [fotos?.length, i]) // eslint-disable-line react-hooks/exhaustive-deps
  const total = urls.length || 4
  const siguiente = () => { if (i + 1 >= Math.min(total, 8)) ctx.terminar(); else setI(i + 1) }
  const sinFotos = [<Lia key="l" pose="saludando" tamano={280} />, <Calma key="c" pose="contenta" tamano={280} />, <Roco key="r" pose="contenta" tamano={280} />, <Chispa key="ch" pose="contenta" tamano={260} />]
  return (
    <Escena lugar="plaza" alCasita={ctx.terminar}>
      <Tocable etiqueta="Siguiente foto" alTocar={siguiente} clase="album-marco" estilo={{ background: MARCOS[i % MARCOS.length] }}>
        <div className="album-foto aparece" key={i}>{urls.length ? <img src={urls[i % urls.length]} alt="" /> : sinFotos[i % 4]}</div>
      </Tocable>
    </Escena>
  )
}

export const moduloAlbum: ModuloJuego = {
  id: 'album', nombre: 'El álbum', lugar: 'plaza', niveles: [3, 4, 5], enfoques: 'todos', pegatina: 'sol', icono: 'casa', Componente: Album,
}

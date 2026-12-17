import { useRef, useState } from 'react'
import { audio } from '../audio/engine'
import { guardarAjustes } from '../data/db'
import { borrarTodo, diasDesde, guardarArchivoCopia, importar, validarCopia } from '../data/copia'
import type { Ajustes } from '../data/modelo'
import { ACERCA_DE, AVISO, BIENVENIDA } from '../content/mayores'
import { FUENTES } from '../content/fuentes'

export function AjustesPantalla({ ajustes, alRepasarBienvenida }: { ajustes: Ajustes; alRepasarBienvenida: () => void }) {
  const [msg, setMsg] = useState('')
  const [borrar, setBorrar] = useState(0)
  const archivo = useRef<HTMLInputElement>(null)
  const g = (c: Partial<Ajustes>) => guardarAjustes(c)
  const dias = diasDesde(ajustes.ultimaCopia)

  const importarArchivo = async (f?: File) => {
    if (!f) return
    try {
      const datos = JSON.parse(await f.text())
      if (!validarCopia(datos)) throw new Error('Este archivo no es una copia de El Valle de las Palabras.')
      if (!confirm('Se sustituirán todos los datos de este iPad por los de la copia. ¿Seguimos?')) return
      await importar(datos)
      setMsg('Copia restaurada.')
    } catch (e) {
      setMsg((e as Error).message)
    }
  }

  return (
    <>
      <div className="m-tarjeta">
        <h3>Copia de seguridad</h3>
        <p>
          {dias === null ? 'Aún no habéis hecho ninguna copia.' : `Última copia: hace ${dias} ${dias === 1 ? 'día' : 'días'}.`}{' '}
          Safari puede borrar los datos de una web en algunas situaciones. Guarda la copia en Archivos, iCloud o envíatela.
        </p>
        <div className="m-fila">
          <button className="m-boton" onClick={async () => { const r = await guardarArchivoCopia(); if (r !== 'cancelado') setMsg('Copia guardada.') }}>Hacer copia</button>
          <button className="m-boton-sec" onClick={() => archivo.current?.click()}>Restaurar una copia</button>
          <input ref={archivo} type="file" accept="application/json,.json" hidden onChange={(e) => importarArchivo(e.target.files?.[0])} />
        </div>
        {msg && <p className="m-ok">{msg}</p>}
      </div>

      <div className="m-tarjeta">
        <h3>Familia, enfoque y tiempos</h3>
        <p>{ajustes.adultos.map((a) => `${a.avatar} ${a.nombre}`).join(' · ')} · Enfoque: {ajustes.enfoque.tipo} · Sesiones de {ajustes.tiempos.sesionMin} min, tope {ajustes.tiempos.topeDiarioMin} min al día</p>
        <button className="m-boton-sec" onClick={alRepasarBienvenida}>Cambiar</button>
      </div>

      <div className="m-tarjeta">
        <h3>Sonido y guion</h3>
        <Interruptor texto="Música" valor={ajustes.musica} alCambiar={(v) => { audio.musica = v; void g({ musica: v }) }} />
        <Interruptor texto="Efectos" valor={ajustes.efectos} alCambiar={(v) => { audio.efectos = v; void g({ efectos: v }) }} />
        <Interruptor texto="Marcador de ritmo en las frases para leer" valor={ajustes.marcadorRitmo} alCambiar={(v) => g({ marcadorRitmo: v })} />
        <label className="m-campo">Velocidad del marcador: {ajustes.silabasPorSegundo.toLocaleString('es-ES')} sílabas por segundo
          <input type="range" min={2.5} max={4} step={0.25} value={ajustes.silabasPorSegundo} onChange={(e) => g({ silabasPorSegundo: Number(e.target.value) })} />
        </label>
        <label className="m-campo">Tamaño de letra de la franja: {ajustes.tamanoFranja} px
          <input type="range" min={17} max={30} step={1} value={ajustes.tamanoFranja} onChange={(e) => g({ tamanoFranja: Number(e.target.value) })} />
        </label>
      </div>

      <div className="m-tarjeta">
        <h3>Nombres de los personajes</h3>
        <div className="m-rejilla">
          {(Object.keys(ajustes.nombresPersonajes) as (keyof Ajustes['nombresPersonajes'])[]).map((k) => (
            <label key={k} className="m-campo">{k === 'lia' ? 'La princesa' : k === 'calma' ? 'La tortuga' : k === 'roco' ? 'El oso' : 'La dragoncita'}
              <input value={ajustes.nombresPersonajes[k]} onChange={(e) => g({ nombresPersonajes: { ...ajustes.nombresPersonajes, [k]: e.target.value } })} />
            </label>
          ))}
        </div>
      </div>

      <div className="m-tarjeta">
        <h3>Instalación y Acceso guiado</h3>
        {BIENVENIDA.instalacion.map((t) => <p key={t}>{t}</p>)}
      </div>

      <div className="m-tarjeta">
        <h3>Acerca de</h3>
        <p>{AVISO}</p>
        <p>{ACERCA_DE}</p>
        <details><summary>Fuentes</summary>
          <ul className="m-lista">{FUENTES.map(([t, u]) => <li key={u}>{t} <span className="m-externo">(enlace externo: {u})</span></li>)}</ul>
        </details>
        <details><summary>Créditos</summary>
          <p>Letra Nunito, de The Nunito Project Authors, con licencia SIL Open Font License 1.1. Personajes, escenarios, música y textos originales de esta app.</p>
        </details>
      </div>

      <div className="m-tarjeta peligro">
        <h3>Borrar todo</h3>
        <p>Borra todos los datos de este iPad: registros, fotos, ajustes y recompensas. No se puede deshacer. Haz antes una copia.</p>
        {borrar === 0 && <button className="m-boton-sec" onClick={() => setBorrar(1)}>Borrar todo</button>}
        {borrar === 1 && <button className="m-boton-sec" onClick={() => setBorrar(2)}>Sí, quiero borrarlo todo</button>}
        {borrar === 2 && (
          <div className="m-fila">
            <button className="m-boton-peligro" onClick={async () => { await borrarTodo(); location.reload() }}>Confirmar: borrar ahora</button>
            <button className="m-enlace" onClick={() => setBorrar(0)}>Mejor no</button>
          </div>
        )}
      </div>
    </>
  )
}

export function Interruptor({ texto, valor, alCambiar }: { texto: string; valor: boolean; alCambiar: (v: boolean) => void }) {
  return (
    <label className="m-interruptor">
      <span>{texto}</span>
      <input type="checkbox" role="switch" checked={valor} onChange={(e) => alCambiar(e.target.checked)} />
    </label>
  )
}

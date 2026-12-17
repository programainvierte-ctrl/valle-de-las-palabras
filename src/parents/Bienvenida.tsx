import { useState } from 'react'
import { guardarAjustes } from '../data/db'
import type { Adulto, Ajustes, Enfoque, Lado } from '../data/modelo'
import { AVISO, AVISO_CON_LOGOPEDA, BIENVENIDA, ENFOQUES, RECOMENDACION_LOGOPEDA } from '../content/mayores'
import { esAppInstalada, pedirPersistencia } from '../platform/plataforma'

export const AVATARES = ['🐱', '🐶', '🦊', '🐻', '🐰', '🦉', '🐢', '🦄']
const LADOS: [Lado, string][] = [['abajo', 'Abajo'], ['arriba', 'Arriba'], ['izquierda', 'Izquierda'], ['derecha', 'Derecha']]

export const nuevoAdulto = (nombre: string, avatar: string): Adulto => ({
  id: crypto.randomUUID(), nombre, avatar, lado: 'abajo', metaSemanal: 4, objetivos: [],
})

/** Bienvenida en seis pantallas breves (§10.1). */
export function Bienvenida({ inicial, alTerminar }: { inicial: Ajustes; alTerminar: () => void }) {
  const [paso, setPaso] = useState(0)
  const [a, setA] = useState<Ajustes>(() => ({
    ...inicial,
    adultos: inicial.adultos.length ? inicial.adultos : [nuevoAdulto('Mamá', '🐱'), nuevoAdulto('Papá', '🐶')],
  }))
  const [hayLogopeda, setHayLogopeda] = useState<boolean | null>(inicial.enfoque.tipo !== 'base' ? true : null)
  const [confirmado, setConfirmado] = useState(inicial.enfoque.tipo !== 'base')
  const instalada = esAppInstalada()

  const cambiar = (c: Partial<Ajustes>) => setA((x) => ({ ...x, ...c }))
  const cambiarAdulto = (id: string, c: Partial<Adulto>) => cambiar({ adultos: a.adultos.map((x) => (x.id === id ? { ...x, ...c } : x)) })

  const terminar = async () => {
    try { await guardarAjustes({ ...a, bienvenidaHecha: true }) } catch (e) { console.error("guardar", e) }
    void pedirPersistencia()
    alTerminar()
  }

  const pasos = [
    <section key="0">
      <h2>{BIENVENIDA.queEs.titulo}</h2>
      {BIENVENIDA.queEs.texto.map((t) => <p key={t}>{t}</p>)}
      <p className="m-aviso">{AVISO}</p>
    </section>,
    <section key="1">
      <h2>La niña</h2>
      <label className="m-campo">Nombre o apodo
        <input value={a.nina.nombre} onChange={(e) => cambiar({ nina: { ...a.nina, nombre: e.target.value } })} placeholder="Como la llaméis en casa" />
      </label>
      <label className="m-campo">¿Cuándo empezó a tartamudear, más o menos?
        <input type="month" value={a.nina.inicio ?? ''} onChange={(e) => cambiar({ nina: { ...a.nina, inicio: e.target.value } })} />
      </label>
      <label className="m-campo">Antecedentes que queráis anotar (opcional)
        <textarea rows={2} value={a.nina.antecedentes ?? ''} onChange={(e) => cambiar({ nina: { ...a.nina, antecedentes: e.target.value } })}
          placeholder="Por ejemplo: alguien de la familia tartamudea desde niño" />
      </label>
    </section>,
    <section key="2">
      <h2>Quién va a jugar</h2>
      {a.adultos.map((ad) => (
        <div key={ad.id} className="m-adulto">
          <input aria-label="Nombre" value={ad.nombre} onChange={(e) => cambiarAdulto(ad.id, { nombre: e.target.value })} />
          <div className="m-fila m-avatares">
            {AVATARES.map((av) => (
              <button key={av} className={`m-avatar ${ad.avatar === av ? 'sel' : ''}`} onClick={() => cambiarAdulto(ad.id, { avatar: av })}>{av}</button>
            ))}
          </div>
          <div className="m-fila">
            <span>Me siento:</span>
            {LADOS.map(([l, n]) => (
              <button key={l} className={`m-chip ${ad.lado === l ? 'sel' : ''}`} onClick={() => cambiarAdulto(ad.id, { lado: l })}>{n}</button>
            ))}
            {a.adultos.length > 1 && <button className="m-enlace" onClick={() => cambiar({ adultos: a.adultos.filter((x) => x.id !== ad.id) })}>Quitar</button>}
          </div>
        </div>
      ))}
      <button className="m-boton-sec" onClick={() => cambiar({ adultos: [...a.adultos, nuevoAdulto('', '🦊')] })}>Añadir otro adulto</button>
    </section>,
    <section key="3">
      <h2>¿Hay logopeda?</h2>
      <div className="m-fila">
        <button className={`m-chip grande ${hayLogopeda === false ? 'sel' : ''}`} onClick={() => { setHayLogopeda(false); cambiar({ enfoque: { tipo: 'base' } }) }}>Todavía no</button>
        <button className={`m-chip grande ${hayLogopeda === true ? 'sel' : ''}`} onClick={() => setHayLogopeda(true)}>Sí</button>
      </div>
      {hayLogopeda === false && <p className="m-aviso">{RECOMENDACION_LOGOPEDA}</p>}
      {hayLogopeda === true && (
        <>
          <p>Elegid el enfoque con ella. Si os ha pedido algo suelto (por ejemplo, jugar con una marioneta que se atasca a propósito, o hablar a compás) y no sabéis el nombre del programa, elegid «Indirecto con logopeda»: después, en la pestaña Logopeda, podréis encender cada cosa por separado. Si no os ha pedido nada concreto, dejad el enfoque base. Se puede cambiar en Ajustes.</p>
          {(Object.keys(ENFOQUES) as Enfoque[]).map((e) => (
            <button key={e} className={`m-opcion ${a.enfoque.tipo === e ? 'sel' : ''}`}
              onClick={() => { setConfirmado(e === 'base'); cambiar({ enfoque: { ...a.enfoque, tipo: e } }) }}>
              <strong>{ENFOQUES[e].nombre}</strong><span>{ENFOQUES[e].texto}</span>
            </button>
          ))}
          {a.enfoque.tipo !== 'base' && (
            <div className="m-confirmar">
              <p>{AVISO_CON_LOGOPEDA}</p>
              <label className="m-campo">Nombre de la logopeda (opcional)
                <input value={a.enfoque.logopeda ?? ''} onChange={(e) => cambiar({ enfoque: { ...a.enfoque, logopeda: e.target.value } })} />
              </label>
              <label className="m-check">
                <input type="checkbox" checked={confirmado} onChange={(e) => {
                  setConfirmado(e.target.checked)
                  cambiar({ enfoque: { ...a.enfoque, activadoEl: e.target.checked ? new Date().toISOString() : undefined } })
                }} />
                Sí, nos lo ha indicado nuestra logopeda
              </label>
            </div>
          )}
        </>
      )}
    </section>,
    <section key="4">
      <h2>Tiempos</h2>
      <p>Cada sesión de juego dura poco y acaba con calma. El tiempo de esta app cuenta dentro de la hora diaria de pantalla que recomienda la OMS entre los 2 y los 4 años.</p>
      <Opciones titulo="Duración de cada sesión" valores={[5, 10, 15]} sufijo=" min" valor={a.tiempos.sesionMin}
        alElegir={(v) => cambiar({ tiempos: { ...a.tiempos, sesionMin: v as 5 | 10 | 15 } })} />
      <Opciones titulo="Tope diario" valores={[15, 20, 30]} sufijo=" min" valor={a.tiempos.topeDiarioMin}
        alElegir={(v) => cambiar({ tiempos: { ...a.tiempos, topeDiarioMin: v } })} />
      <Opciones titulo="Días de juego sugeridos por semana" valores={[3, 4, 5]} valor={a.tiempos.diasSemana}
        alElegir={(v) => cambiar({ tiempos: { ...a.tiempos, diasSemana: v as 3 | 4 | 5 } })} />
    </section>,
    <section key="5">
      <h2>Instalación y Acceso guiado</h2>
      <p className={instalada ? 'm-ok' : 'm-aviso'}>
        {instalada ? 'La app está instalada en la pantalla de inicio. Perfecto: aquí se guardará todo.' : 'Ahora mismo estás en Safari. Antes de empezar a anotar, instala la app:'}
      </p>
      {BIENVENIDA.instalacion.map((t) => <p key={t}>{t}</p>)}
    </section>,
  ]

  const puedeSeguir =
    (paso !== 1 || a.nina.nombre.trim().length > 0) &&
    (paso !== 2 || a.adultos.every((x) => x.nombre.trim())) &&
    (paso !== 3 || (hayLogopeda !== null && (a.enfoque.tipo === 'base' || confirmado)))

  return (
    <main className="mayores bienvenida">
      <p className="m-pasos">{paso + 1} de {pasos.length}</p>
      {pasos[paso]}
      <div className="m-fila m-navegar">
        {paso > 0 && <button className="m-boton-sec" onClick={() => setPaso(paso - 1)}>Atrás</button>}
        {paso < pasos.length - 1
          ? <button className="m-boton" disabled={!puedeSeguir} onClick={() => setPaso(paso + 1)}>Seguir</button>
          : <button className="m-boton" onClick={terminar}>Empezar</button>}
      </div>
    </main>
  )
}

export function Opciones({ titulo, valores, valor, alElegir, sufijo = '' }: {
  titulo: string; valores: number[]; valor: number; alElegir: (v: number) => void; sufijo?: string
}) {
  return (
    <div className="m-opciones">
      <span>{titulo}</span>
      <div className="m-fila">
        {valores.map((v) => <button key={v} className={`m-chip ${v === valor ? 'sel' : ''}`} onClick={() => alElegir(v)}>{v}{sufijo}</button>)}
      </div>
    </div>
  )
}

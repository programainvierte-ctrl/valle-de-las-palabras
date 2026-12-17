import { useEffect, useState } from 'react'
import { audio } from '../audio/engine'
import { textoObjetivo } from '../content/objetivos'
import { db, hoy } from '../data/db'
import type { Ajustes, TiempoEspecial as RegTE } from '../data/modelo'
import { pantallaDespierta } from '../platform/plataforma'
import './especial.css'

type Paso = 'quien' | 'tarjeta' | 'reloj' | 'registro'

/** Tiempo Especial (§9): la app protege este rato apartándose. Reloj de arena lento, sin números. */
export function TiempoEspecial({ ajustes, alSalir }: { ajustes: Ajustes; alSalir: () => void }) {
  const [paso, setPaso] = useState<Paso>(ajustes.adultos.length > 1 ? 'quien' : 'tarjeta')
  const [adulto, setAdulto] = useState(ajustes.adultos[0]?.id ?? '')
  const durMin = (ajustes.enfoque.tipo === 'indirecto' ? Number(ajustes.enfoque.parametros?.tiempoEspecialMin ?? 5) : 5)
  const [fin, setFin] = useState(0)
  const [despierta, setDespierta] = useState(true)
  const [reg, setReg] = useState<Partial<RegTE>>({})
  const ad = ajustes.adultos.find((a) => a.id === adulto)
  const indirecto = ajustes.enfoque.tipo === 'indirecto'

  useEffect(() => {
    if (paso !== 'reloj') return
    void pantallaDespierta(true).then(setDespierta)
    // Se mira la hora real, no un contador: si el iPad se bloquea, al volver se sabe si el rato ya ha pasado.
    const acaba = Date.now() + durMin * 60_000
    let hecho = false
    const mirar = () => {
      if (hecho || Date.now() < acaba) return
      hecho = true
      void audio.despertar().then(() => audio.campanita())
      void pantallaDespierta(false); setPaso('registro')
    }
    const t = setInterval(mirar, 1000)
    const alVolver = () => { if (document.visibilityState === 'visible') { mirar(); if (!hecho) void pantallaDespierta(true) } }
    document.addEventListener('visibilitychange', alVolver)
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', alVolver); void pantallaDespierta(false) }
  }, [paso, durMin])

  const guardar = async () => {
    await db.tiemposEspeciales.add({
      fecha: hoy(), adulto, duracionMin: durMin, objetivo: ad?.objetivos[0], hora: new Date().toTimeString().slice(0, 5), ...reg,
    })
    alSalir()
  }

  if (paso === 'reloj')
    return (
      <div className="te-reloj" onClick={() => setFin((f) => f + 1)}>
        <ArenaLenta duracionMs={durMin * 60_000} />
        {!despierta && <p className="te-aviso">Este iPad no puede mantener la pantalla encendida sola. Si se apaga, no pasa nada: al encenderla, la app sabrá si el rato ya ha pasado.</p>}
        {fin >= 5 && <button className="m-boton-sec te-salir" onClick={() => setPaso('registro')}>Terminar ya</button>}
      </div>
    )

  return (
    <main className="mayores">
      <header className="m-cabecera"><h1>Tiempo Especial</h1><button className="m-boton-sec" onClick={alSalir}>Volver</button></header>
      {paso === 'quien' && (
        <div className="m-tarjeta">
          <h3>¿Quién hace el Tiempo Especial?</h3>
          <div className="m-fila">
            {ajustes.adultos.map((a) => (
              <button key={a.id} className={`m-chip grande ${adulto === a.id ? 'sel' : ''}`} onClick={() => setAdulto(a.id)}>{a.avatar} {a.nombre}</button>
            ))}
          </div>
          <div className="m-fila m-navegar"><button className="m-boton" onClick={() => setPaso('tarjeta')}>Seguir</button></div>
        </div>
      )}
      {paso === 'tarjeta' && (
        <div className="m-tarjeta te-tarjeta">
          <p className="te-grande">Dile que elija un juguete o un juego. No vale un cuento, la tele ni la tablet.</p>
          <p>Sentaos a su altura, sin distracciones. Atiende a lo que dice, no a cómo lo dice. Son {durMin} minutos y no se alarga.</p>
          {ad?.objetivos.length ? <p><strong>Tu objetivo:</strong> {ad.objetivos.map(textoObjetivo).join(' ')}</p> : <p className="m-ayuda">Puedes elegir tu objetivo de la semana en la pestaña Tiempo Especial de la Zona de mayores.</p>}
          <div className="m-fila m-navegar"><button className="m-boton" onClick={() => { void audio.despertar(); setPaso('reloj') }}>Empezar</button></div>
        </div>
      )}
      {paso === 'registro' && (
        <div className="m-tarjeta">
          <h3>¿Qué tal ha ido?</h3>
          <label className="m-campo">¿A qué habéis jugado?<input value={reg.juego ?? ''} onChange={(e) => setReg({ ...reg, juego: e.target.value })} /></label>
          {ad?.objetivos[0] && (
            <div className="m-opciones"><span>Tu objetivo («{textoObjetivo(ad.objetivos[0])}») te ha resultado…</span>
              <div className="m-fila">
                {(['facil', 'regular', 'dificil'] as const).map((d) => (
                  <button key={d} className={`m-chip ${reg.dificultad === d ? 'sel' : ''}`} onClick={() => setReg({ ...reg, dificultad: d })}>{d === 'facil' ? 'Fácil' : d === 'regular' ? 'Regular' : 'Difícil'}</button>
                ))}
              </div>
            </div>
          )}
          {indirecto && (
            <>
              <label className="m-campo">Materiales<input value={reg.materiales ?? ''} onChange={(e) => setReg({ ...reg, materiales: e.target.value })} /></label>
              <label className="m-campo">¿Cómo ha reaccionado ella?<input value={reg.reaccion ?? ''} onChange={(e) => setReg({ ...reg, reaccion: e.target.value })} /></label>
            </>
          )}
          <label className="m-campo">Nota (opcional)<textarea rows={2} value={reg.nota ?? ''} onChange={(e) => setReg({ ...reg, nota: e.target.value })} /></label>
          <div className="m-fila m-navegar"><button className="m-boton" onClick={guardar}>Guardar</button></div>
        </div>
      )}
    </main>
  )
}

/** Reloj de arena que se vacía muy despacio. Sin números. */
function ArenaLenta({ duracionMs }: { duracionMs: number }) {
  return (
    <svg viewBox="0 0 120 200" width={180} height={300} aria-label="Reloj de arena" style={{ ['--dur' as string]: `${duracionMs}ms` }}>
      <defs>
        <clipPath id="arriba"><path d="M20 20 H100 Q100 70 64 96 H56 Q20 70 20 20Z" /></clipPath>
        <clipPath id="abajo"><path d="M56 104 H64 Q100 130 100 180 H20 Q20 130 56 104Z" /></clipPath>
      </defs>
      <path d="M14 12 H106 M14 188 H106" stroke="#d9a55b" strokeWidth={8} strokeLinecap="round" />
      <path d="M20 20 H100 Q100 70 64 100 Q100 130 100 180 H20 Q20 130 56 100 Q20 70 20 20Z" fill="rgba(255,255,255,0.08)" stroke="#fdf1e6" strokeWidth={3} />
      <g clipPath="url(#arriba)"><rect className="arena-arriba" x={0} y={20} width={120} height={80} fill="#f7c59f" /></g>
      <g clipPath="url(#abajo)"><rect className="arena-abajo" x={0} y={100} width={120} height={80} fill="#f7c59f" /></g>
      <line x1={60} y1={96} x2={60} y2={180} stroke="#f7c59f" strokeWidth={2} className="arena-hilo" />
    </svg>
  )
}

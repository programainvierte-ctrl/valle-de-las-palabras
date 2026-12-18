import { useEffect, useMemo, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { audio } from '../audio/engine'
import { Calma, Chispa, Lia, Roco } from '../characters'
import { Franja } from '../coach/Franja'
import { AyudaJuego, BotonAyuda, tocaAyuda } from '../coach/Ayuda'
import { NOMBRE_LUGAR } from '../content/ayuda'
import { CARTAS_PERSONAJES, MISIONES, sesion as T } from '../content/juegos'
import { comentario, type Momento } from '../content/comentarios'
import { elogioPara } from '../content/elogios'
import { textoObjetivo } from '../content/objetivos'
import { contar, resumenFeedback } from '../data/logopeda'
import { LIDCOMBE } from '../content/logopeda'
import { db, hoy } from '../data/db'
import { proponerDiaDificil } from '../data/estadisticas'
import type { Ajustes, Sesion as RegSesion } from '../data/modelo'
import { dibujoDePegatina, leerRecompensas, premiarJuego } from '../data/recompensas'
import { Dibujo } from '../games/Dibujos'
import { Escena, Tocable } from '../games/Escena'
import { juegosDeLugar as juegosDeLugarBase, juegosDisponibles as disponiblesBase } from '../games/registro'
import { atascoDisponible } from '../games/atasco/Atasco'
import type { Lugar, ModuloJuego, Nivel, Propuesta } from '../games/tipos'
import { CandadoAdulto } from '../parents/Cierre'
import { pantallaDespierta } from '../platform/plataforma'
import { Tesoro } from '../world/Tesoro'
import { tesoro as TESORO } from '../content/juegos'
import { Mapa, type Luz } from '../world/Mapa'
import { anotarSesion, guardarEstado, leerEstado, type EstadoSesion } from './estado'
import { duracionSesion, nivelEfectivo, rutaDelDia } from './planificador'
import { RedDeSeguridad } from '../platform/RedDeSeguridad'
import './sesion.css'

type Fase = 'saludo' | 'quien' | 'mapa' | 'elegir' | 'juego' | 'pegatina' | 'cierre' | 'tesoro' | 'carta'

/** Una sesión de juego completa (§7.7). Nunca se corta un juego a medias. */
export function Sesion({ ajustes, alSalir, alMayores }: { ajustes: Ajustes; alSalir: () => void; alMayores: () => void }) {
  const restaurada = useMemo(() => leerEstado(), [])
  const juegosDisponibles = (a: Ajustes) => disponiblesBase(a).filter((j) => j.id !== 'atasco' || atascoDisponible(!!est?.diaDificil))
  const juegosDeLugar = (l: Lugar, a: Ajustes) => juegosDeLugarBase(l, a).filter((j) => j.id !== 'atasco' || atascoDisponible(!!est?.diaDificil))
  const [fase, setFase] = useState<Fase>(restaurada ? (restaurada.registro !== undefined ? 'cierre' : 'mapa') : 'saludo')
  const [est, setEst] = useState<EstadoSesion | null>(restaurada)
  const [lugar, setLugar] = useState<Lugar | null>(null)
  const [juego, setJuego] = useState<ModuloJuego | null>(null)
  const [propuestas, setPropuestas] = useState<Propuesta[]>([])
  const [celebrar, setCelebrar] = useState(0)
  const [pegatina, setPegatina] = useState<{ pegatina: string; coleccionCompleta: boolean } | null>(null)
  const [ahora, setAhora] = useState(Date.now())
  const [verAyuda, setVerAyuda] = useState(false)
  const severidad = useLiveQuery(() => db.severidad.toArray(), []) ?? []
  const sesionesHoy = useLiveQuery(() => db.sesiones.where('inicio').startsWith(hoy()).toArray(), []) ?? []
  const ayer = useLiveQuery(async () => {
    const f = new Date(Date.now() - 86400000)
    const ses = await db.sesiones.where('inicio').startsWith(hoy(f)).toArray()
    return ses.flatMap((s) => s.juegos)
  }, []) ?? []
  const recompensas = useLiveQuery(() => leerRecompensas(), [])

  useEffect(() => { void pantallaDespierta(true); audio.ambiente(true); return () => { void pantallaDespierta(false); audio.ambiente(false) } }, [])
  useEffect(() => { const t = setInterval(() => setAhora(Date.now()), 5000); return () => clearInterval(t) }, [])
  useEffect(() => { guardarEstado(est) }, [est, fase])

  const adulto = ajustes.adultos.find((a) => a.id === est?.adulto) ?? ajustes.adultos[0]
  const transcurrido = est ? ahora - est.inicio : 0
  const luz: Luz = !est ? 'manana' : transcurrido >= est.duracionMs ? 'noche' : transcurrido >= est.duracionMs * 0.75 ? 'atardecer' : 'manana'
  const soloRincon = luz === 'noche'
  const disponibles = juegosDisponibles(ajustes)
  const rutaLugares = (est?.ruta ?? []).map((id) => disponibles.find((j) => j.id === id)?.lugar).filter(Boolean) as Lugar[]

  const usadoHoyMin = sesionesHoy.reduce((s, x) => s + (x.fin ? (new Date(x.fin).getTime() - new Date(x.inicio).getTime()) / 60000 : 0), 0)
  const sugerirDificil = proponerDiaDificil(severidad, hoy())

  // Franja: saludo y mapa
  useEffect(() => {
    if (fase === 'saludo') setPropuestas([{ tipo: 'leer', texto: T.saludo(ajustes.nombresPersonajes.lia) }, { tipo: 'nota', texto: 'Para empezar, que ella toque a Lía.' }])
    if (fase === 'mapa') setPropuestas(soloRincon
      ? [{ tipo: 'leer', texto: T.atardecer }]
      : [
          ...(est?.diaDificil ? [{ tipo: 'objetivo' as const, texto: T.diaDificil }] : []),
          ...(adulto?.objetivos.length ? [{ tipo: 'objetivo' as const, texto: textoObjetivo(objetivoDeHoy(adulto.objetivos, est?.juegos.length ?? 0)) }] : []),
          { tipo: 'nota', texto: 'Ella elige: que toque a un amigo para ir a sus juegos. Lo que brilla es lo de hoy, pero todo vale.' },
          ...(est?.invitado ? [{ tipo: 'leer' as const, texto: T.invitadoSaludo }] : []),
        ])
  }, [fase, soloRincon]) // eslint-disable-line react-hooks/exhaustive-deps

  const empezar = (adultoId: string, nivel: number, diaDificil: boolean, invitado: boolean) => {
    const n = nivelEfectivo(nivel, diaDificil)
    const dur = duracionSesion(ajustes.tiempos.sesionMin, ajustes.tiempos.topeDiarioMin, usadoHoyMin, diaDificil)
    void db.ajustes.update('app', { 'valor.nivel': nivel } as never)
    setEst({ inicio: Date.now(), adulto: adultoId, nivel: n, diaDificil, invitado, juegos: [], duracionMs: dur, ruta: rutaDelDia(disponibles, n, ayer, diaDificil) })
    setFase('mapa')
  }

  const elegirLugar = (l: Lugar) => {
    const js = juegosDeLugar(l, ajustes)
    if (!js.length) return // lugar aún sin juegos: el personaje saluda y ya
    setLugar(l)
    if (js.length === 1) abrir(js[0])
    else { setPropuestas([{ tipo: 'nota', texto: `Juegos de ${NOMBRE_LUGAR[l].replace(/^(Castillo|Estanque|Bosque|Nubes) de /, '')}: dile los nombres y que elija uno tocando su dibujo.` }]); setFase('elegir') }
  }
  const abrir = (j: ModuloJuego) => { setVerAyuda(tocaAyuda(j.id)); terminando.current = false; abiertoEn.current = Date.now(); nPropuestas.current = 0; setJuego(j); setPropuestas([]); setFase('juego') }
  const abiertoEn = useRef(0)
  const nPropuestas = useRef(0)
  const nElogios = useRef(0)
  /**
   * Lo que el juego propone, más lo que acompaña siempre al adulto: de vez en cuando un elogio que describe
   * lo que ella ha hecho y, al empezar cada juego, su objetivo de la semana. Las herramientas con logopeda llevan lo suyo.
   */
  const proponerEnJuego = (ps: Propuesta[]) => {
    if (!juego || juego.id === 'compas' || juego.id === 'saltitos' || ps.length === 0) { setPropuestas(ps); return }
    const n = nPropuestas.current++
    const extra: Propuesta[] = []
    if (n === 0 && adulto?.objetivos.length) extra.push({ tipo: 'objetivo', texto: textoObjetivo(objetivoDeHoy(adulto.objetivos, est?.juegos.length ?? 0)) })
    const momento = MOMENTO_DE[juego.id]
    if (momento && n > 0 && n % 2 === 0) extra.push({ tipo: 'comentario', texto: comentario(momento, n / 2 + (est?.juegos.length ?? 0)) })
    if (n % 2 === 1 && !ps.some((p) => p.tipo === 'elogio')) extra.push({ tipo: 'elogio', texto: elogioPara(juego.id, nElogios.current++) })
    setPropuestas([...ps, ...extra])
  }
  /** Casita a medias: si casi no se ha jugado, se vuelve al mapa sin más; si ya se ha jugado un rato, cuenta como jugado. */
  const salirDelJuego = () => {
    if (Date.now() - abiertoEn.current >= 45_000) { void terminarJuego(); return }
    setJuego(null); setFase('mapa')
  }

  const terminando = useRef(false)
  const terminarJuego = async () => {
    if (!juego || !est || terminando.current) return // dos dedos a la vez no dan dos pegatinas
    terminando.current = true
    setEst({ ...est, juegos: [...est.juegos, juego.id] })
    if (juego.id === 'rincon') { await cerrar(); return } // el Rincón no da recompensas ni cuenta nada
    const p = await premiarJuego(juego.lugar)
    setPegatina(p)
    audio.celebracion()
    setPropuestas([{ tipo: 'leer', texto: T.pegatina }, { tipo: 'nota', texto: 'Toca la pegatina para volver al mapa. La guarda en su tesoro (el cofre del mapa).' }])
    setFase('pegatina')
  }

  const [carta, setCarta] = useState<(typeof CARTAS_PERSONAJES)[number] | null>(null)
  const cerrar = async () => {
    void pantallaDespierta(false)
    // La sesión se anota ya: si cierran la app sin tocar «¿Qué tal ha ido?», el rato jugado no se pierde.
    if (est && est.registro === undefined) {
      const actual = { ...est, juegos: juego && !est.juegos.includes(juego.id) ? [...est.juegos, juego.id] : est.juegos }
      const registro = await anotarSesion(actual)
      setEst({ ...actual, registro })
    }
    // De vez en cuando, un personaje le deja una carta que el adulto lee en voz alta (§11.1).
    if (Math.random() < 0.4) {
      const c = CARTAS_PERSONAJES[Math.floor(Math.random() * CARTAS_PERSONAJES.length)]
      setCarta(c); setPropuestas([{ tipo: 'leer', texto: c.texto }, { tipo: 'nota', texto: 'Una carta de un amigo. Cuando acabéis, toca la carta para terminar.' }]); setFase('carta'); return
    }
    setFase('cierre')
  }
  const lidcombe = ajustes.enfoque.tipo === 'lidcombe' && !!ajustes.enfoque.activadoEl

  const guardarSesion = async (valoracion: RegSesion['valoracion']) => {
    if (est) await anotarSesion(est, Date.now(), valoracion)
    guardarEstado(null)
    alSalir()
  }

  const nombrar = (pr: Propuesta): Propuesta => ({ ...pr, texto: conNombres(pr.texto, ajustes.nombresPersonajes) })

  const ctx = juego && est ? {
    nivel: est.nivel as Nivel, diaDificil: est.diaDificil, enfoque: ajustes.enfoque.tipo, nombres: ajustes.nombresPersonajes,
    proponer: proponerEnJuego, terminar: terminarJuego, salir: salirDelJuego, celebrar, invitado: est.invitado,
    parametros: ajustes.enfoque.parametros ?? {}, interruptores: ajustes.interruptores,
  } : null

  const franja = adulto && fase !== 'quien' && fase !== 'cierre' && (
    <Franja propuestas={propuestas.map(nombrar)} hablar={ajustes.voz && !(fase === 'juego' && verAyuda)} lado={adulto.lado} tamano={ajustes.tamanoFranja} marcador={ajustes.marcadorRitmo} sps={ajustes.silabasPorSegundo}
      alElogiar={() => { setCelebrar((c) => c + 1); audio.celebracion(); if (lidcombe && fase === 'juego') void contar('elogio', 'sesion') }}
      alMantener={lidcombe && ajustes.interruptores.feedbackTartamudeo ? () => void contar('reconocer-tart', 'sesion') : undefined} />
  )

  return (
    <>
      {fase === 'saludo' && (
        <Escena lugar="castillo" alCasita={() => setFase('quien')}>
          <div className="saludo-amigos aparece">
            <Tocable etiqueta="Lía" alTocar={() => setFase('quien')}><Lia pose="saludando" tamano={190} /></Tocable>
            <Calma pose="saludando" tamano={170} /><Roco pose="saludando" tamano={200} /><Chispa pose="saludando" tamano={150} />
          </div>
          <p className="pista-toca">👆 Toca a Lía para empezar</p>
        </Escena>
      )}
      {fase === 'quien' && (
        <Quien ajustes={ajustes} sugerirDificil={sugerirDificil} usadoHoyMin={usadoHoyMin} alEmpezar={empezar} alSalir={alSalir} />
      )}
      {fase === 'mapa' && (
        <Mapa luz={luz} ruta={soloRincon ? ['rincon'] : rutaLugares} soloRincon={soloRincon} estrellas={recompensas?.estrellas ?? 0} alElegir={elegirLugar} alTesoro={() => { setPropuestas([{ tipo: 'leer', texto: TESORO.leer }, { tipo: 'comentario', texto: TESORO.comentario }, { tipo: 'leer', texto: TESORO.colores }]); setFase('tesoro') }} />
      )}
      {fase === 'tesoro' && (
        <Tesoro alVolver={() => setFase('mapa')} />
      )}
      {fase === 'elegir' && lugar && (
        <Escena lugar={lugar} alCasita={() => setFase('mapa')}>
          <h2 className="elegir-titulo">{NOMBRE_LUGAR[lugar]} · elegid un juego</h2>
          <div className={`juego-fila ${juegosDeLugar(lugar, ajustes).length > 3 ? 'muchos' : ''}`}>
            {juegosDeLugar(lugar, ajustes).map((j) => (
              <Tocable key={j.id} etiqueta={j.nombre} alTocar={() => abrir(j)}>
                <Dibujo id={j.icono ?? 'flor'} tamano={juegosDeLugar(lugar, ajustes).length > 3 ? 120 : 160} />
                <span className="tocable-nombre">{j.nombre}</span>
              </Tocable>
            ))}
          </div>
        </Escena>
      )}
      {fase === 'juego' && juego && ctx && <RedDeSeguridad key={juego.id} alFallar={() => { setJuego(null); setFase('mapa') }}><juego.Componente ctx={ctx} /></RedDeSeguridad>}
      {fase === 'juego' && juego && (verAyuda ? <AyudaJuego juego={juego} alCerrar={() => setVerAyuda(false)} /> : <BotonAyuda alTocar={() => setVerAyuda(true)} />)}
      {fase === 'pegatina' && pegatina && (
        <Escena lugar={juego?.lugar ?? 'castillo'} alCasita={() => setFase('mapa')}>
          <Tocable etiqueta="Pegatina" clase="pegatina aparece" alTocar={() => setFase('mapa')}>
            <Dibujo id={dibujoDePegatina(pegatina.pegatina)} tamano={240} />
          </Tocable>
          <p className="pista-toca">¡Pegatina nueva! Tócala para volver al mapa</p>
          {pegatina.coleccionCompleta && <div className="fiesta" aria-hidden>{[...Array(12)].map((_, i) => <span key={i} style={{ left: `${8 + i * 7.5}%`, animationDelay: `${i * 0.3}s` }} />)}</div>}
        </Escena>
      )}
      {fase === 'carta' && carta && (
        <Escena lugar="castillo" alCasita={() => setFase('cierre')}>
          <Tocable etiqueta="Carta" clase="carta-personaje aparece" alTocar={() => setFase('cierre')}>
            {carta.de === 'lia' ? <Lia pose="contenta" tamano={220} /> : carta.de === 'calma' ? <Calma pose="contenta" tamano={220} /> : carta.de === 'roco' ? <Roco pose="contenta" tamano={230} /> : <Chispa pose="contenta" tamano={200} />}
            <Dibujo id="carta" tamano={150} />
          </Tocable>
        </Escena>
      )}
      {fase === 'cierre' && <Cierre alGuardar={guardarSesion} lidcombe={lidcombe} />}
      {franja}
      {fase !== 'quien' && fase !== 'cierre' && <CandadoAdulto alAbrir={() => { guardarEstado(est); alMayores() }} />}
    </>
  )
}

/** Qué tipo de comentario encaja en cada juego, para que el adulto comente en vez de preguntar. */
const MOMENTO_DE: Record<string, Momento> = {
  album: 'recordando', teatro: 'imaginando', puente: 'haciendo', 'veo-veo': 'mirando', tienda: 'jugando', misiones: 'jugando',
  armario: 'mirando', cartas: 'haciendo', nenufares: 'jugando', merienda: 'haciendo', rincon: 'cerrando', caras: 'imaginando',
}

const objetivoDeHoy = (objetivos: string[], n: number) => objetivos[n % objetivos.length]

const DE_SERIE = { lia: 'Lía', calma: 'Calma', roco: 'Roco', chispa: 'Chispa' } as const
/** Si la familia ha cambiado los nombres de los personajes, la franja los usa también en los textos fijos. */
export function conNombres(texto: string, nombres: Ajustes['nombresPersonajes']): string {
  let t = texto
  for (const k of Object.keys(DE_SERIE) as (keyof typeof DE_SERIE)[]) {
    const nuevo = nombres[k]?.trim()
    if (nuevo && nuevo !== DE_SERIE[k]) t = t.split(DE_SERIE[k]).join(nuevo)
  }
  return t
}

/** ¿Quién juega hoy? Pantalla para el adulto: perfil, nivel, día difícil e invitado. */
function Quien({ ajustes, sugerirDificil, usadoHoyMin, alEmpezar, alSalir }: {
  ajustes: Ajustes; sugerirDificil: boolean; usadoHoyMin: number; alEmpezar: (a: string, n: number, d: boolean, i: boolean) => void; alSalir: () => void
}) {
  const [adulto, setAdulto] = useState(ajustes.adultos[0]?.id ?? '')
  const [nivel, setNivel] = useState(ajustes.nivel ?? 1)
  const [dificil, setDificil] = useState(sugerirDificil)
  const [invitado, setInvitado] = useState(false)
  const agotado = usadoHoyMin >= ajustes.tiempos.topeDiarioMin
  return (
    <main className="mayores quien">
      <h2>¿Quién juega hoy?</h2>
      <p className="m-ayuda" style={{ fontSize: 18 }}>Esta pantalla es para ti. Toca tu nombre y pulsa <strong>Al valle</strong>. Si es la primera vez, deja lo demás como está.</p>
      <div className="m-fila">
        {ajustes.adultos.map((a) => (
          <button key={a.id} className={`m-opcion quien-adulto ${adulto === a.id ? 'sel' : ''}`} onClick={() => setAdulto(a.id)}>
            <span style={{ fontSize: 40 }}>{a.avatar}</span><strong>{a.nombre}</strong>
          </button>
        ))}
      </div>
      <div className="m-opciones"><span>Qué invitamos a decir (escalera de frases)</span>
        <div className="m-fila">
          {['N0 · sin palabras', 'N1 · una palabra', 'N2 · dos o tres', 'N3 · frase corta', 'N4 · varias frases', 'N5 · charla libre'].map((t, n) => (
            <button key={n} className={`m-chip ${nivel === n ? 'sel' : ''}`} onClick={() => setNivel(n)}>{t}</button>
          ))}
        </div>
        <p className="m-ayuda">Las primeras semanas, N1–N2. Sube solo cuando le resulte claramente fácil varios días; baja sin dudar si le cuesta. Nunca limita lo que ella quiera contar.</p>
      </div>
      <label className="m-check"><input type="checkbox" checked={dificil} onChange={(e) => setDificil(e.target.checked)} /> Hoy le cuesta más</label>
      {sugerirDificil && <p className="m-ayuda">Ayer el registro quedó bastante por encima de su media. Os proponemos un día tranquilo: más juego y canción, menos habla.</p>}
      <label className="m-check"><input type="checkbox" checked={invitado} onChange={(e) => setInvitado(e.target.checked)} /> Trae un muñeco de invitado</label>
      {agotado && <p className="m-aviso">Hoy ya habéis jugado {Math.round(usadoHoyMin)} minutos, el tope diario. La sesión irá directa al Rincón Tranquilo. ¿Y si probáis un Tiempo Especial sin tablet?</p>}
      <div className="m-fila m-navegar">
        <button className="m-boton-sec" onClick={alSalir}>Ahora no</button>
        <button className="m-boton" disabled={!adulto} onClick={() => alEmpezar(adulto, nivel, dificil, invitado)}>Al valle</button>
      </div>
    </main>
  )
}

/** Solo para el adulto: tarjeta de 10 segundos y misión del día. */
function Cierre({ alGuardar, lidcombe }: { alGuardar: (v: RegSesion['valoracion']) => void; lidcombe: boolean }) {
  const mision = useRef(MISIONES[Math.floor(Math.random() * MISIONES.length)]).current
  const cs = useLiveQuery(() => db.feedback.where('fecha').equals(hoy()).toArray(), []) ?? []
  const r = resumenFeedback(cs.filter((c) => c.contexto === 'sesion'))
  return (
    <main className="mayores quien">
      <h2>¿Qué tal ha ido?</h2>
      <div className="m-fila">
        <button className="m-chip grande" onClick={() => alGuardar('bien')}>Bien</button>
        <button className="m-chip grande" onClick={() => alGuardar('regular')}>Regular</button>
        <button className="m-chip grande" onClick={() => alGuardar('dificil')}>Difícil</button>
      </div>
      <div className="m-tarjeta" style={{ marginTop: 20 }}>
        <h3>Misión para fuera de la pantalla</h3>
        <p style={{ fontSize: 22 }}>{mision.replace(/ · /g, ' ')}</p>
        <p className="m-ayuda">Sin prisa y sin tener que hablar: lo importante es hacerlo juntos.</p>
      </div>
      {lidcombe && (
        <div className="m-tarjeta">
          <h3>Solo para ti: comentarios de hoy en las sesiones</h3>
          <p>{r.suave} de habla suave · {r.tart} sobre atascos{r.proporcion !== null ? ` · ${Math.round(r.proporcion * 100)} % de habla suave` : ''}.</p>
          <p className="m-ayuda">{LIDCOMBE.recordatorioProporcion}</p>
        </div>
      )}
    </main>
  )
}

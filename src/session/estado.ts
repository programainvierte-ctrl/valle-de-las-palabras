import { db, hoy } from '../data/db'
import type { Sesion } from '../data/modelo'
import { cerrarDia } from '../data/recompensas'

/** Estado de la sesión en curso, guardado a menudo para restaurarlo si iPadOS recarga la app. */
export interface EstadoSesion {
  inicio: number
  adulto: string
  nivel: number
  diaDificil: boolean
  invitado: boolean
  juegos: string[]
  duracionMs: number
  ruta: string[]
  /** Última vez que se guardó: sirve de hora de fin si la sesión se quedó a medias. */
  visto?: number
  /** Fila de la tabla de sesiones, si ya se ha anotado. */
  registro?: number
}
const CLAVE = 'valle-sesion'
const CADUCA_MS = 45 * 60_000
export const guardarEstado = (e: EstadoSesion | null) => (e ? localStorage.setItem(CLAVE, JSON.stringify({ ...e, visto: Date.now() })) : localStorage.removeItem(CLAVE))
function leerCrudo(): EstadoSesion | null {
  try { return JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as EstadoSesion | null } catch { return null }
}
export function leerEstado(): EstadoSesion | null {
  const e = leerCrudo()
  return e && Date.now() - e.inicio < CADUCA_MS ? e : null
}

const SORPRESAS = ['color-capa', 'decorado-teatro', 'color-bufanda', 'flor-jardin']

/** Anota la sesión en cuanto termina el juego (la valoración llega después, si llega). Devuelve su número de fila. */
export async function anotarSesion(e: EstadoSesion, fin = Date.now(), valoracion?: Sesion['valoracion']): Promise<number> {
  const inicio = new Date(e.inicio)
  const fila: Sesion = {
    inicio: `${hoy(inicio)}T${inicio.toTimeString().slice(0, 8)}`, fin: new Date(fin).toISOString(),
    adulto: e.adulto, juegos: e.juegos, nivel: e.nivel, diaDificil: e.diaDificil, valoracion,
  }
  if (e.registro !== undefined) { await db.sesiones.update(e.registro, { valoracion, juegos: e.juegos }); return e.registro }
  const id = (await db.sesiones.add(fila)) as number
  await cerrarDia(SORPRESAS[e.juegos.length % SORPRESAS.length], hoy(inicio))
  return id
}

/** Al abrir la app: si quedó una sesión a medias y ya ha caducado, se anota para que el rato jugado no se pierda. */
export async function recuperarSesionCaducada(): Promise<void> {
  const e = leerCrudo()
  if (!e || Date.now() - e.inicio < CADUCA_MS) return
  localStorage.removeItem(CLAVE)
  if (e.registro === undefined && e.juegos.length > 0) await anotarSesion(e, Math.min(e.visto ?? e.inicio + e.duracionMs, e.inicio + CADUCA_MS))
}

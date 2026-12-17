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
}
const CLAVE = 'valle-sesion'
export const guardarEstado = (e: EstadoSesion | null) => (e ? localStorage.setItem(CLAVE, JSON.stringify(e)) : localStorage.removeItem(CLAVE))
export function leerEstado(): EstadoSesion | null {
  try {
    const e = JSON.parse(localStorage.getItem(CLAVE) ?? 'null') as EstadoSesion | null
    return e && Date.now() - e.inicio < 45 * 60_000 ? e : null
  } catch { return null }
}

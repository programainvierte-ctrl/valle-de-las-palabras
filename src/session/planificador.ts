import type { ModuloJuego, Nivel } from '../games/tipos'

/** Juegos tranquilos y de poco hablar, preferidos en días difíciles (R12). */
export const JUEGOS_DIA_DIFICIL = ['puente', 'canta', 'rincon']

/**
 * Ruta del día: 2–3 juegos adecuados al nivel y distintos de los de ayer.
 * Nunca incluye el Rincón (es el cierre). En días difíciles, prioriza juegos de poco hablar.
 */
export function rutaDelDia(disponibles: ModuloJuego[], nivel: Nivel, ayer: string[], diaDificil: boolean, azar = Math.random): string[] {
  const aptos = disponibles.filter((j) => j.id !== 'rincon' && j.niveles.includes(nivel))
  const puntuar = (j: ModuloJuego) =>
    (ayer.includes(j.id) ? -10 : 0) + (diaDificil && JUEGOS_DIA_DIFICIL.includes(j.id) ? 5 : 0) + azar()
  const orden = [...aptos].sort((a, b) => puntuar(b) - puntuar(a))
  return orden.slice(0, aptos.length >= 3 ? 3 : 2).map((j) => j.id)
}

/** Nivel efectivo: en día difícil, N0–N1 como máximo. */
export function nivelEfectivo(nivel: number, diaDificil: boolean): Nivel {
  const n = Math.max(0, Math.min(5, Math.round(nivel))) as Nivel
  return diaDificil ? (Math.min(n, 1) as Nivel) : n
}

/** Duración de la sesión en ms (más corta en días difíciles), recortada por lo que quede del tope diario. */
export function duracionSesion(sesionMin: number, topeDiarioMin: number, usadoHoyMin: number, diaDificil: boolean): number {
  const objetivo = diaDificil ? Math.max(5, Math.round(sesionMin * 0.6)) : sesionMin
  const queda = Math.max(0, topeDiarioMin - usadoHoyMin)
  return Math.min(objetivo, queda) * 60_000
}

import { useSyncExternalStore } from 'react'

/** Colores que ella ha elegido en su tesoro para la capa de Lía y la bufanda de Roco. Valen en toda la app. */
export interface Colores { capa?: string; bufanda?: string }

/** El primero es el de serie (capa de retales, bufanda rosa); los demás se van abriendo con los días de juego. */
export const PALETA = [undefined, '#f4a6c0', '#8db36b', '#a9d3f0', '#f7dc7a', '#c9b3e6', '#f7c59f', '#9ed9cc', '#d96f98'] as const

let estado: Colores = {}
const oyentes = new Set<() => void>()
export function ponerColores(c: Colores): void {
  if (c.capa === estado.capa && c.bufanda === estado.bufanda) return
  estado = { capa: c.capa, bufanda: c.bufanda }
  oyentes.forEach((f) => f())
}
export const useColores = (): Colores =>
  useSyncExternalStore((f) => { oyentes.add(f); return () => { oyentes.delete(f) } }, () => estado)

/** Cuántos colores hay abiertos: tres de entrada y uno más por cada sesión jugada. */
export const coloresAbiertos = (sorpresas: number) => Math.min(PALETA.length, 3 + sorpresas)
export function siguienteColor(actual: string | undefined, abiertos: number): string | undefined {
  const i = PALETA.indexOf(actual as never)
  return PALETA[(i + 1) % Math.max(1, abiertos)]
}

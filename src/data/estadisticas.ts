import type { Severidad } from './modelo'

/** Media móvil de N días sobre los registros (ordenados por fecha). */
export function mediaMovil(regs: Severidad[], dias = 7): { fecha: string; media: number }[] {
  const orden = [...regs].sort((a, b) => a.fecha.localeCompare(b.fecha))
  return orden.map((r) => {
    const fin = new Date(r.fecha).getTime()
    const ventana = orden.filter((x) => {
      const t = new Date(x.fecha).getTime()
      return t <= fin && t > fin - dias * 86400000
    })
    return { fecha: r.fecha, media: ventana.reduce((s, x) => s + x.tipico, 0) / ventana.length }
  })
}

export type Tendencia = 'a-menos' | 'se-mantiene' | 'a-mas' | 'pocos-datos'

/**
 * Tendencia de las últimas 4 semanas: pendiente de la recta de mínimos cuadrados.
 * Se exige un mínimo de 10 registros. Un cambio de menos de 1 punto en 4 semanas cuenta como «se mantiene».
 */
export function tendencia(regs: Severidad[], hoy = new Date()): Tendencia {
  const desde = hoy.getTime() - 28 * 86400000
  const v = regs.filter((r) => new Date(r.fecha).getTime() > desde)
  if (v.length < 10) return 'pocos-datos'
  const xs = v.map((r) => (new Date(r.fecha).getTime() - desde) / 86400000)
  const ys = v.map((r) => r.tipico)
  const mx = xs.reduce((a, b) => a + b, 0) / xs.length
  const my = ys.reduce((a, b) => a + b, 0) / ys.length
  const num = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0)
  const den = xs.reduce((s, x) => s + (x - mx) ** 2, 0)
  const cambio28 = den ? (num / den) * 28 : 0
  if (cambio28 <= -1) return 'a-menos'
  if (cambio28 >= 1) return 'a-mas'
  return 'se-mantiene'
}

/** Media de las dos últimas semanas (sin contar hoy), para proponer «día difícil». */
export function mediaDosSemanas(regs: Severidad[], fechaHoy: string): number | null {
  const t = new Date(fechaHoy).getTime()
  const v = regs.filter((r) => {
    const x = new Date(r.fecha).getTime()
    return x < t && x >= t - 14 * 86400000
  })
  return v.length ? v.reduce((s, r) => s + r.tipico, 0) / v.length : null
}

/** ¿El SR de ayer quedó claramente por encima de la media? (≥ 2 puntos) */
export function proponerDiaDificil(regs: Severidad[], fechaHoy: string): boolean {
  const ayer = new Date(new Date(fechaHoy).getTime() - 86400000).toISOString().slice(0, 10)
  const r = regs.find((x) => x.fecha === ayer)
  const m = mediaDosSemanas(regs.filter((x) => x.fecha !== ayer), fechaHoy)
  return !!r && m !== null && r.tipico - m >= 2
}

/** Patrones: SR medio por categoría, solo con ≥10 días en la categoría. */
export function patrones(regs: Severidad[], clave: (r: Severidad) => string[]): { categoria: string; media: number; dias: number }[] {
  const grupos = new Map<string, number[]>()
  for (const r of regs) for (const c of clave(r)) grupos.set(c, [...(grupos.get(c) ?? []), r.tipico])
  const global = regs.length ? regs.reduce((s, r) => s + r.tipico, 0) / regs.length : 0
  return [...grupos.entries()]
    .filter(([, v]) => v.length >= 10)
    .map(([categoria, v]) => ({ categoria, media: v.reduce((a, b) => a + b, 0) / v.length, dias: v.length }))
    .sort((a, b) => Math.abs(b.media - global) - Math.abs(a.media - global))
}

export const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const porDiaSemana = (r: Severidad) => [DIAS_SEMANA[new Date(r.fecha + 'T12:00').getDay()]]
export const porEtiqueta = (r: Severidad) => r.etiquetas

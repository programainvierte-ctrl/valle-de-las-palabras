import { describe, expect, it } from 'vitest'
import { JUEGOS } from '../games/registro'
import { duracionSesion, nivelEfectivo, rutaDelDia } from './planificador'

const base = JUEGOS.filter((j) => j.enfoques === 'todos')

describe('planificador de sesión', () => {
  it('la ruta tiene 2 o 3 juegos, sin el Rincón y del nivel adecuado', () => {
    const r = rutaDelDia(base, 1, [], false)
    expect(r.length).toBeGreaterThanOrEqual(2)
    expect(r).not.toContain('rincon')
    for (const id of r) expect(base.find((j) => j.id === id)!.niveles).toContain(1)
  })
  it('evita los juegos de ayer cuando hay alternativa', () => {
    const r = rutaDelDia(base, 1, ['armario', 'cuentos'], false, () => 0.5)
    expect(r.slice(0, 2)).not.toContain('armario')
    expect(r.slice(0, 2)).not.toContain('cuentos')
  })
  it('en día difícil prioriza juegos de poco hablar y baja el nivel', () => {
    expect(nivelEfectivo(3, true)).toBe(1)
    expect(nivelEfectivo(3, false)).toBe(3)
    const r = rutaDelDia(base, 1, [], true, () => 0.5)
    expect(['puente', 'canta']).toContain(r[0])
  })
  it('respeta el tope diario y acorta los días difíciles', () => {
    expect(duracionSesion(10, 20, 0, false)).toBe(600_000)
    expect(duracionSesion(10, 20, 15, false)).toBe(300_000)
    expect(duracionSesion(10, 20, 25, false)).toBe(0)
    expect(duracionSesion(10, 20, 0, true)).toBe(360_000)
  })
})

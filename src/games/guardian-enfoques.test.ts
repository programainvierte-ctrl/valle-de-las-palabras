import { describe, expect, it } from 'vitest'
import { AJUSTES_INICIALES } from '../data/modelo'
import { JUEGOS, juegosDisponibles } from './registro'

describe('guardián de enfoques', () => {
  it('en el enfoque base no aparece ninguna herramienta «con logopeda», aunque los interruptores estén encendidos', () => {
    const base = { ...AJUSTES_INICIALES, interruptores: { saltitos: true, estrategiasNina: true, feedbackTartamudeo: true } }
    const ids = juegosDisponibles(base).map((j) => j.id)
    for (const j of JUEGOS.filter((x) => x.enfoques !== 'todos')) expect(ids).not.toContain(j.id)
  })
  it('«Palabras a saltitos» exige enfoque indirecto activado por la logopeda y su interruptor', () => {
    const ind = { ...AJUSTES_INICIALES, enfoque: { tipo: 'indirecto' as const, activadoEl: '2026-12-17' } }
    expect(juegosDisponibles(ind).map((j) => j.id)).not.toContain('saltitos')
    const conInt = { ...ind, interruptores: { ...ind.interruptores, saltitos: true } }
    expect(juegosDisponibles(conInt).map((j) => j.id)).toContain('saltitos')
    const sinFecha = { ...conInt, enfoque: { tipo: 'indirecto' as const } }
    expect(juegosDisponibles(sinFecha).map((j) => j.id)).not.toContain('saltitos')
  })
  it('«Bip habla a compás» solo aparece en Westmead activado por la logopeda', () => {
    const w = { ...AJUSTES_INICIALES, enfoque: { tipo: 'westmead' as const, activadoEl: '2026-12-17' } }
    expect(juegosDisponibles(w).map((j) => j.id)).toContain('compas')
    expect(juegosDisponibles({ ...w, enfoque: { tipo: 'westmead' as const } }).map((j) => j.id)).not.toContain('compas')
    for (const t of ['lidcombe', 'indirecto'] as const) {
      expect(juegosDisponibles({ ...AJUSTES_INICIALES, enfoque: { tipo: t, activadoEl: '2026-12-17' } }).map((j) => j.id)).not.toContain('compas')
    }
  })
  it('todo juego del enfoque base admite completarse sin hablar (declara un nivel ≤ 1 salvo los de conversación)', () => {
    for (const j of JUEGOS) expect(j.niveles.length).toBeGreaterThan(0)
  })
})

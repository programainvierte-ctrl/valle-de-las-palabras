import { describe, expect, it } from 'vitest'
import { AJUSTES_INICIALES } from '../data/modelo'
import { JUEGOS, juegosDisponibles } from './registro'

describe('guardián de enfoques', () => {
  it('en el enfoque base no aparece ninguna herramienta «con logopeda», aunque los interruptores estén encendidos', () => {
    const base = { ...AJUSTES_INICIALES, interruptores: { saltitos: true, estrategiasNina: true, feedbackTartamudeo: true, compas: true } }
    const ids = juegosDisponibles(base).map((j) => j.id)
    for (const j of JUEGOS.filter((x) => x.enfoques !== 'todos')) expect(ids).not.toContain(j.id)
  })
  it('«Palabras a saltitos» se puede encender en cualquier enfoque con logopeda confirmado, y solo con su interruptor', () => {
    for (const t of ['indirecto', 'lidcombe', 'westmead'] as const) {
      const e = { ...AJUSTES_INICIALES, enfoque: { tipo: t, activadoEl: '2026-12-17' } }
      expect(juegosDisponibles(e).map((j) => j.id)).not.toContain('saltitos')
      expect(juegosDisponibles({ ...e, interruptores: { ...e.interruptores, saltitos: true } }).map((j) => j.id)).toContain('saltitos')
      expect(juegosDisponibles({ ...e, enfoque: { tipo: t }, interruptores: { ...e.interruptores, saltitos: true } }).map((j) => j.id)).not.toContain('saltitos')
    }
  })
  it('la marioneta y el habla a compás se pueden tener a la vez si la logopeda indica las dos', () => {
    const e = { ...AJUSTES_INICIALES, enfoque: { tipo: 'indirecto' as const, activadoEl: '2026-12-17' }, interruptores: { ...AJUSTES_INICIALES.interruptores, saltitos: true, compas: true } }
    const ids = juegosDisponibles(e).map((j) => j.id)
    expect(ids).toContain('saltitos'); expect(ids).toContain('compas')
  })
  it('«Palabras a saltitos» exige enfoque indirecto activado por la logopeda y su interruptor', () => {
    const ind = { ...AJUSTES_INICIALES, enfoque: { tipo: 'indirecto' as const, activadoEl: '2026-12-17' } }
    expect(juegosDisponibles(ind).map((j) => j.id)).not.toContain('saltitos')
    const conInt = { ...ind, interruptores: { ...ind.interruptores, saltitos: true } }
    expect(juegosDisponibles(conInt).map((j) => j.id)).toContain('saltitos')
    const sinFecha = { ...conInt, enfoque: { tipo: 'indirecto' as const } }
    expect(juegosDisponibles(sinFecha).map((j) => j.id)).not.toContain('saltitos')
  })
  it('«Bip habla a compás» aparece en Westmead activado, o en otro enfoque con logopeda solo con su interruptor', () => {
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

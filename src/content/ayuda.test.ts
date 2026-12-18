import { describe, expect, it } from 'vitest'
import { JUEGOS } from '../games/registro'
import { AYUDA } from './ayuda'

describe('instrucciones para los mayores', () => {
  it.each(JUEGOS.map((j) => [j.id, j.nombre]))('el juego «%s» explica cómo se juega', (id) => {
    const a = AYUDA[id]
    expect(a).toBeDefined()
    for (const t of [a.deQueVa, a.ella, a.tu, a.fin]) expect(t.length).toBeGreaterThan(5)
  })
})

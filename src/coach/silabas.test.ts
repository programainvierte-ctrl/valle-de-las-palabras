import { describe, expect, it } from 'vitest'
import { cronograma, silabas, trocear } from './silabas'

describe('contador de sílabas', () => {
  it.each([
    ['perro', 2], ['mariposa', 4], ['león', 2], ['día', 2], ['poeta', 3], ['ciudad', 2], ['agua', 2],
    ['hoy', 1], ['teatro', 3], ['sombrero', 3], ['queso', 2], ['guitarra', 3], ['búho', 2], ['y', 1],
    ['rey', 1], ['oye', 2], ['país', 2], ['tío', 2], ['aire', 2], ['Anda', 2], ['rojo.', 2],
  ])('%s tiene %i', (p, n) => expect(silabas(p)).toBe(n))
})

describe('guion con pausas', () => {
  it('separa palabras y pausas', () => {
    const t = trocear('Anda · has puesto el sombrero rojo.')
    expect(t.map((x) => (x.tipo === 'pausa' ? '·' : x.texto))).toEqual(['Anda', '·', 'has', 'puesto', 'el', 'sombrero', 'rojo.'])
  })
  it('a 3 sílabas por segundo, «Anda» dura 667 ms y la pausa 1,5 s', () => {
    const c = cronograma(trocear('Anda · has'), 3)
    expect(Math.round(c[1])).toBe(667)
    expect(Math.round(c[2])).toBe(2167)
  })
})

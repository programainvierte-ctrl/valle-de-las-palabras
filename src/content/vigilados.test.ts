import { describe, expect, it } from 'vitest'
import { buscarProhibidas } from './guardian'
import { ELOGIOS } from './elogios'
import { CUENTOS } from './cuentos'
import { CANCIONES } from './canciones'
import { TEXTOS_JUEGOS, TEXTOS_FASE5, CARTAS_PERSONAJES } from './juegos'

const textos = [
  ...ELOGIOS,
  ...CUENTOS.flatMap((c) => [c.titulo, ...c.escenas.flatMap((e) => (e.tipo === 'eleccion' ? [e.texto, ...e.opciones.flatMap((o) => [o.etiqueta, o.sigue])] : [e.texto]))]),
  ...CANCIONES.flatMap((c) => [c.titulo, ...c.versos.map((v) => v.texto)]),
  ...TEXTOS_JUEGOS,
  ...TEXTOS_FASE5,
]

describe('guardián de contenido: juegos, cuentos, canciones y elogios', () => {
  it('hay al menos 40 elogios descriptivos', () => expect(ELOGIOS.length).toBeGreaterThanOrEqual(40))
  it.each(textos)('«%s»', (t) => expect(buscarProhibidas(t)).toEqual([]))
  it('ningún elogio habla de su forma de hablar', () => {
    for (const e of ELOGIOS) expect(e).not.toMatch(/habl|dicho|pronunci|fluid|suave/i)
  })
})

describe('contenido mínimo (§14)', () => {
  it('30 cartas de personajes', () => expect(CARTAS_PERSONAJES.length).toBeGreaterThanOrEqual(30))
})

import { describe, expect, it } from 'vitest'
import { buscarProhibidas } from './guardian'
import { ELOGIOS } from './elogios'
import { CUENTOS } from './cuentos'
import { CANCIONES } from './canciones'
import { TEXTOS_JUEGOS, TEXTOS_FASE5, CARTAS_PERSONAJES, MISIONES } from './juegos'
import { ELECCIONES, TEMAS, VOCABULARIO, delTema, fraseHallazgo, fraseHueco, fraseVeo, type Tema } from './vocabulario'
import { TODOS_LOS_COMENTARIOS } from './comentarios'
import { LIDCOMBE } from './logopeda'
import { LECCIONES } from './lecciones'
import { DIBUJOS_DISPONIBLES } from '../games/Dibujos'

const textos = [
  ...ELOGIOS,
  ...CUENTOS.flatMap((c) => [c.titulo, ...c.escenas.flatMap((e) => (e.tipo === 'eleccion' ? [e.texto, ...e.opciones.flatMap((o) => [o.etiqueta, o.sigue])] : [e.texto]))]),
  ...CANCIONES.flatMap((c) => [c.titulo, ...c.versos.map((v) => v.texto)]),
  ...TEXTOS_JUEGOS,
  ...TEXTOS_FASE5,
  ...VOCABULARIO.flatMap((p) => [fraseHueco(p), fraseVeo(p), fraseHallazgo(p)]),
  ...ELECCIONES.map((e) => e.texto),
  ...TODOS_LOS_COMENTARIOS,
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
  it('200 palabras ilustradas en 10 temas, con sílabas, sin repetir y con 20 frases con hueco por tema', () => {
    expect(VOCABULARIO.length).toBeGreaterThanOrEqual(200)
    expect(new Set(VOCABULARIO.map((p) => p.id)).size).toBe(VOCABULARIO.length)
    for (const t of Object.keys(TEMAS) as Tema[]) {
      expect(delTema(t).length).toBeGreaterThanOrEqual(20)
      expect(new Set(delTema(t).map(fraseHueco)).size).toBeGreaterThanOrEqual(20)
    }
    for (const p of VOCABULARIO) { expect(p.silabas).toBeGreaterThan(0); expect(p.dibujo.length).toBeGreaterThan(0); expect(fraseHueco(p).endsWith('…')).toBe(true) }
  })
  it('60 arranques de comentario, todos afirmaciones', () => {
    expect(TODOS_LOS_COMENTARIOS.length).toBeGreaterThanOrEqual(60)
    for (const c of TODOS_LOS_COMENTARIOS) { expect(c).not.toMatch(/[¿?]/); expect(c).toContain(' · ') }
  })
  it('40 preguntas de elección, siempre entre dos cosas con dibujo', () => {
    expect(ELECCIONES.length).toBeGreaterThanOrEqual(40)
    for (const e of ELECCIONES) { expect(e.texto).toMatch(/^¿.+ · o .+\?$/); expect(e.a.id).not.toBe(e.b.id) }
  })
  it('12 cuentos de 4 a 6 escenas, con hueco, elección y dibujos que existen', () => {
    expect(CUENTOS.length).toBeGreaterThanOrEqual(12)
    const existe = (d: string) => DIBUJOS_DISPONIBLES.includes(d) || ['oso', 'princesa', 'tortuga', 'dragon'].includes(d) || VOCABULARIO.some((p) => p.id === d)
    for (const c of CUENTOS) {
      expect(c.escenas.length).toBeGreaterThanOrEqual(4); expect(c.escenas.length).toBeLessThanOrEqual(6)
      expect(c.escenas.some((e) => e.tipo === 'hueco')).toBe(true); expect(c.escenas.some((e) => e.tipo === 'eleccion')).toBe(true)
      for (const e of c.escenas) for (const d of e.tipo === 'eleccion' ? e.opciones.map((o) => o.dibujo) : [e.dibujo]) expect(existe(d), `${c.id}: ${d}`).toBe(true)
    }
  })
  it('8 canciones de cuatro versos con gesto y melodía pentatónica', () => {
    expect(CANCIONES.length).toBeGreaterThanOrEqual(8)
    for (const c of CANCIONES) { expect(c.versos.length).toBe(4); expect(c.melodia.length).toBe(4); for (const m of c.melodia.flat()) { expect(m).toBeGreaterThanOrEqual(0); expect(m).toBeLessThanOrEqual(7) } }
  })
  it('40 misiones y 16 lecciones', () => { expect(MISIONES.length).toBeGreaterThanOrEqual(40); expect(LECCIONES.length).toBeGreaterThanOrEqual(16) })
  it('frases de feedback Lidcombe: 15 de elogio, 6 de pregunta, 6 de reconocimiento y 4 + 4 de tartamudeo', () => {
    expect(LIDCOMBE.frasesSuave.elogiar.length).toBeGreaterThanOrEqual(15); expect(LIDCOMBE.frasesSuave.preguntar.length).toBeGreaterThanOrEqual(6)
    expect(LIDCOMBE.frasesSuave.reconocer.length).toBeGreaterThanOrEqual(6)
    expect(LIDCOMBE.frasesTartamudeo.reconocer.length).toBeGreaterThanOrEqual(4); expect(LIDCOMBE.frasesTartamudeo.autocorreccion.length).toBeGreaterThanOrEqual(4)
  })
})

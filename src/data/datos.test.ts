import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { ValleDB, fotosDelAlbum, guardarAjustes, leerAjustes } from './db'
import { exportar, importar, borrarTodo } from './copia'
import { mediaMovil, tendencia, proponerDiaDificil, patrones, porDiaSemana } from './estadisticas'
import type { Severidad } from './modelo'

const sr = (fecha: string, tipico: number, etiquetas: string[] = []): Severidad => ({ fecha, tipico, etiquetas })
const dia = (n: number) => new Date(Date.UTC(2026, 0, 1) + n * 86400000).toISOString().slice(0, 10)

describe('copia de seguridad', () => {
  it('exportar, borrar todo e importar devuelve exactamente lo mismo', async () => {
    const base = new ValleDB('prueba-copia')
    await guardarAjustes({ bienvenidaHecha: true, nina: { nombre: 'Peque' } }, base)
    await base.severidad.bulkPut([sr('2026-01-01', 3, ['cansada']), sr('2026-01-02', 2)])
    await base.fotos.add({ fecha: '2026-01-01', tipo: 'album', blob: new Blob([new Uint8Array([1, 2, 3])], { type: 'image/png' }) })
    const antes = await exportar(base)
    await borrarTodo(base)
    expect(await base.severidad.count()).toBe(0)
    await importar(JSON.parse(JSON.stringify(antes)), base)
    const despues = await exportar(base)
    expect(despues.tablas).toEqual(antes.tablas)
    expect((await leerAjustes(base)).nina.nombre).toBe('Peque')
    const foto = await base.fotos.toArray()
    expect(new Uint8Array(await foto[0].blob.arrayBuffer())).toEqual(new Uint8Array([1, 2, 3]))
  })

  it('rechaza archivos que no son copias', async () => {
    await expect(importar({ cosa: 1 } as never, new ValleDB('prueba-mala'))).rejects.toThrow()
  })
})

describe('fotos del álbum', () => {
  it('se leen sin error, con y sin fotos', async () => {
    const base = new ValleDB('prueba-album')
    expect(await fotosDelAlbum(base)).toEqual([])
    await base.fotos.add({ fecha: '2026-01-01', tipo: 'album', blob: new Blob(['x']) })
    expect((await fotosDelAlbum(base)).length).toBe(1)
  })
})

describe('estadísticas del registro de severidad', () => {
  it('media móvil de 7 días', () => {
    const m = mediaMovil([sr(dia(0), 2), sr(dia(1), 4), sr(dia(10), 6)])
    expect(m.map((x) => x.media)).toEqual([2, 3, 6])
  })

  it('tendencia: pocos datos, a menos, a más y se mantiene', () => {
    const fin = new Date(Date.UTC(2026, 0, 28))
    expect(tendencia([sr(dia(1), 5)], fin)).toBe('pocos-datos')
    const baja = [...Array(20)].map((_, i) => sr(dia(i + 7), 6 - i * 0.2))
    expect(tendencia(baja, fin)).toBe('a-menos')
    const sube = [...Array(20)].map((_, i) => sr(dia(i + 7), 1 + i * 0.2))
    expect(tendencia(sube, fin)).toBe('a-mas')
    const igual = [...Array(20)].map((_, i) => sr(dia(i + 7), 3 + (i % 2)))
    expect(tendencia(igual, fin)).toBe('se-mantiene')
  })

  it('propone día difícil si ayer fue claramente peor que su media', () => {
    const regs = [...Array(10)].map((_, i) => sr(dia(i), 2))
    regs.push(sr(dia(10), 5))
    expect(proponerDiaDificil(regs, dia(11))).toBe(true)
    regs[10] = sr(dia(10), 3)
    expect(proponerDiaDificil(regs, dia(11))).toBe(false)
  })

  it('patrones solo con 10 días o más por categoría', () => {
    const regs = [...Array(9)].map((_, i) => sr(dia(i * 7), 4))
    expect(patrones(regs, porDiaSemana)).toEqual([])
    regs.push(sr(dia(70), 4))
    expect(patrones(regs, porDiaSemana)).toHaveLength(1)
  })
})

import { criteriosFase2, resumenFeedback } from './logopeda'
describe('herramientas con logopeda', () => {
  const sr = (fecha: string, tipico: number) => ({ fecha, tipico, etiquetas: [] })
  it('criterio de Fase 2: 7 días registrados, todos 0–1 y al menos cuatro a 0', () => {
    const dias = ['2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17']
    expect(criteriosFase2(dias.map((d, i) => sr(d, i < 4 ? 0 : 1)), '2026-12-17').cumple).toBe(true)
    expect(criteriosFase2(dias.map((d, i) => sr(d, i < 3 ? 0 : 1)), '2026-12-17').cumple).toBe(false)
    expect(criteriosFase2(dias.map((d, i) => sr(d, i === 0 ? 2 : 0)), '2026-12-17').cumple).toBe(false)
    expect(criteriosFase2(dias.slice(1).map((d) => sr(d, 0)), '2026-12-17').cumple).toBe(false)
  })
  it('resumen de feedback: proporción de habla suave', () => {
    const r = resumenFeedback([
      { fecha: 'x', contexto: 'sesion', tipo: 'elogio', n: 8 }, { fecha: 'x', contexto: 'sesion', tipo: 'pregunta', n: 1 },
      { fecha: 'x', contexto: 'sesion', tipo: 'reconocer-tart', n: 1 }, { fecha: 'x', contexto: 'natural', tipo: 'elogio', n: 3 },
    ])
    expect(r.suave).toBe(12); expect(r.tart).toBe(1); expect(r.naturales).toBe(3)
  })
})

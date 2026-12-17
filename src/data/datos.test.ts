import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { ValleDB, guardarAjustes, leerAjustes } from './db'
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

import { describe, expect, it } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { textosVigilados } from './es'
import { buscarProhibidas } from './guardian'

describe('guardián de contenido', () => {
  it('detecta las expresiones prohibidas', () => {
    expect(buscarProhibidas('Dilo más despacio')).not.toEqual([])
    expect(buscarProhibidas('Respira hondo')).not.toEqual([])
    expect(buscarProhibidas('¡Rápido!')).not.toEqual([])
    expect(buscarProhibidas('Es tartamuda')).not.toEqual([])
    expect(buscarProhibidas('A veces tartamudea')).toEqual([])
  })

  it.each(textosVigilados)('«%s» no contiene expresiones prohibidas', (texto) => {
    expect(buscarProhibidas(texto)).toEqual([])
  })
})

function ficheros(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? ficheros(p) : [p]
  })
}

describe('guardián de red', () => {
  it('el código no carga nada de internet', () => {
    const externos = ficheros('src')
      .filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith('.test.ts'))
      .filter((f) => /(https?:)?\/\/[a-z0-9-]+\.[a-z]/i.test(readFileSync(f, 'utf8')))
    expect(externos).toEqual([])
  })
})

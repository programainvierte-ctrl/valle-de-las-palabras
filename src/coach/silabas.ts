/**
 * Contador aproximado de sílabas en español, para el marcador de ritmo.
 * Cuenta núcleos vocálicos: dos vocales fuertes seguidas (a, e, o) forman hiato,
 * y una débil acentuada (í, ú) junto a una fuerte también.
 */
const FUERTES = 'aeoáéó'
const DEBILES_ACENTUADAS = 'íú'
const VOCALES = 'aeiouáéíóúü'

export function silabas(palabra: string): number {
  const p = palabra.toLowerCase().replace(/[^a-záéíóúüñ]/g, '')
  if (!p) return 0
  let n = 0
  let previa = ''
  for (let i = 0; i < p.length; i++) {
    let c = p[i]
    // «y» final tras vocal (hoy, rey) se une al núcleo anterior; «y» aislada («y») es vocal.
    if (c === 'y') {
      if (p.length === 1) return 1
      if (i === p.length - 1 && VOCALES.includes(previa)) c = 'i'
      else { previa = ''; continue }
    }
    if (!VOCALES.includes(c)) { previa = ''; continue }
    if (!previa) n++
    else {
      const hiato =
        (FUERTES.includes(previa) && FUERTES.includes(c)) ||
        (DEBILES_ACENTUADAS.includes(c) && FUERTES.includes(previa)) ||
        (DEBILES_ACENTUADAS.includes(previa) && FUERTES.includes(c))
      if (hiato) n++
    }
    previa = c
  }
  return Math.max(n, 1)
}

export type Trozo = { tipo: 'palabra'; texto: string; silabas: number } | { tipo: 'pausa' }

/** Divide una frase con pausas « · » en palabras y pausas. */
export function trocear(frase: string): Trozo[] {
  const out: Trozo[] = []
  for (const parte of frase.split(/\s*·\s*/)) {
    if (out.length) out.push({ tipo: 'pausa' })
    for (const w of parte.split(/\s+/).filter(Boolean)) out.push({ tipo: 'palabra', texto: w, silabas: silabas(w) })
  }
  return out
}

/** Tiempos (ms) de inicio de cada trozo, al ritmo dado, con pausas de 1,5 s. */
export function cronograma(trozos: Trozo[], silabasPorSegundo = 3, pausaMs = 1500): number[] {
  let t = 0
  return trozos.map((tr) => {
    const inicio = t
    t += tr.tipo === 'pausa' ? pausaMs : (Math.max(tr.silabas, 1) / silabasPorSegundo) * 1000
    return inicio
  })
}

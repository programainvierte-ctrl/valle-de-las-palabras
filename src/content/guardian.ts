/**
 * Guardián de contenido (R4, R5, R10).
 * Palabras prohibidas en todo lo dirigido a la niña y en lo que se sugiere decirle.
 * Las lecciones para adultos quedan fuera.
 */
export const PROHIBIDAS: RegExp[] = [
  /despaci/i, // despacio, despacito
  /respir/i, // respira, respirar
  /tranquil/i,
  /repit|repet/i,
  /otra vez/i,
  /r[aá]pid/i,
  /deprisa/i,
  /\bmal\b/i,
  /tartamud[ao]\b/i, // «tartamuda» como etiqueta (el verbo «tartamudea» sí se permite)
  /tartaj/i,
  /problema/i,
  /defecto/i,
  /\bcur(ar|a|ará)\b/i,
  /dilo bien/i,
]

export function buscarProhibidas(texto: string): string[] {
  return PROHIBIDAS.filter((re) => re.test(texto)).map((re) => re.source)
}

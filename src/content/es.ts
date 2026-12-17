/**
 * Textos en español de España.
 * - `paraNina`: lo que ve u oye la niña (por ahora, casi nada: ella no lee).
 * - `franja`: frases que el adulto lee en voz alta o le sugerimos decir.
 * - `mayores`: textos de la Zona de mayores (fuera del guardián de contenido).
 * Las pausas se marcan con « · ».
 */
export const paraNina = {
  saludoLia: 'Hola · ¡Qué bien que hayas venido!',
  saludoRoco: 'Buenas tardes · amiga.',
  saludoCalma: 'Hoy tengo · un cuento nuevo.',
  saludoChispa: '¡Mira cuántas · estrellas!',
  despedida: 'Me ha encantado · jugar contigo.',
} as const

export const franja = {
  frustracion: 'Hablar a veces cuesta. No pasa nada · tengo tiempo.',
  cierre: 'Me ha encantado jugar contigo.',
  comentarioEjemplo: 'Anda · has puesto el sombrero rojo.',
  eleccionEjemplo: '¿Le damos pera · o le damos pan?',
  huecoEjemplo: 'El perro dice…',
  elogioEjemplo: 'Has buscado con mucha paciencia. Eso es ser buena exploradora.',
} as const

export const mayores = {
  tituloApp: 'El Valle de las Palabras',
  avisoNoSanitario:
    'Esta app no es un producto sanitario ni está validada clínicamente. Ofrece información general y no sustituye la valoración de una logopeda.',
  botonJugar: 'Jugar',
  hojaEstilo: 'Hoja de estilo',
} as const

/** Todos los textos que pasan por el guardián de contenido. */
export const textosVigilados: string[] = [...Object.values(paraNina), ...Object.values(franja)]

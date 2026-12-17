/** Elogios descriptivos (enfoque base): describen lo que ha hecho y nombran la cualidad. Ninguno sobre su habla. */
export const ELOGIOS: string[] = [
  'Has buscado con mucha paciencia. Eso es ser buena exploradora.',
  'Has esperado tu turno. Qué paciencia.',
  'Qué buena idea lo del sombrero.',
  'Has elegido unos colores preciosos. Tienes muy buen gusto.',
  'Has ayudado a Roco. Eres muy buena amiga.',
  'Has puesto la piedra justo ahí. Qué bien lo has pensado.',
  'Has compartido la merienda. Eso es ser generosa.',
  'Te has fijado en el gato escondido. Qué ojos tan atentos.',
  'Has construido un puente enorme. Eres una gran constructora.',
  'Has cantado conmigo. Me encanta cantar contigo.',
  'Has probado algo nuevo. Eso es ser valiente.',
  'Has escuchado todo el cuento. Qué bien escuchas.',
  'Has decidido cómo seguía el cuento. Tienes mucha imaginación.',
  'Has ordenado las cartas una a una. Qué cuidadosa.',
  'Has dado de comer a todos. Te acuerdas de cada amigo.',
  'Has dejado que Lía eligiera también. Qué detalle.',
  'Has tocado las estrellas con mucho cuidado. Qué suavidad.',
  'Has seguido aunque costaba. Eso es tener fuerza.',
  'Has pensado una solución tú sola. Qué lista.',
  'Has hecho reír a Roco. Tienes mucha gracia.',
  'Has invitado a tu muñeco a jugar. Qué buena anfitriona.',
  'Has esperado a que Calma terminara. Qué respeto.',
  'Has elegido las botas para la lluvia. Qué bien pensado.',
  'Has mezclado colores que no se me habían ocurrido. Qué original.',
  'Has ayudado a recoger. Eres muy colaboradora.',
  'Has mirado cada dibujo con atención. Qué observadora.',
  'Has jugado conmigo todo el rato. Me lo he pasado genial.',
  'Has llevado la carta a su casa. Qué buena mensajera.',
  'Has hecho los gestos de la canción. Qué bien bailas.',
  'Has consolado a Roco cuando estaba triste. Qué cariñosa.',
  'Has esperado a que se encendieran las estrellas. Qué paciencia.',
  'Has puesto la mesa para todos. Qué detallista.',
  'Has escogido tú el juego. Sabes muy bien lo que te gusta.',
  'Has probado las dos opciones. Eso es ser curiosa.',
  'Has construido algo distinto a la última vez. Qué creativa.',
  'Has prestado atención a tu invitado. Eres muy atenta.',
  'Has sonreído a Chispa. Qué simpática.',
  'Has hecho el abrazo de oso. Qué abrazos tan buenos das.',
  'Has dejado sitio para mí. Qué compañera tan buena.',
  'Has terminado el juego conmigo. Qué bien lo hemos pasado juntos.',
]

const E = (...inicios: string[]) => inicios.map((i) => {
  const e = ELOGIOS.find((x) => x.startsWith(i))
  if (!e) throw new Error(`Elogio no encontrado: ${i}`)
  return e
})

/** Elogios que encajan con lo que se hace en cada juego (la franja ofrece uno de vez en cuando). */
export const ELOGIOS_POR_JUEGO: Record<string, string[]> = {
  armario: E('Has elegido unos colores', 'Has elegido las botas', 'Qué buena idea', 'Has dejado que Lía', 'Has mezclado colores'),
  merienda: E('Has compartido la merienda', 'Has dado de comer', 'Has puesto la mesa', 'Has esperado tu turno'),
  veoveo: E('Has buscado con mucha paciencia', 'Te has fijado', 'Has mirado cada dibujo'),
  cuentos: E('Has escuchado todo el cuento', 'Has decidido cómo seguía', 'Has mirado cada dibujo'),
  nenufares: E('Has esperado tu turno', 'Has esperado a que Calma', 'Has dejado sitio'),
  ritmos: E('Has probado algo nuevo', 'Has hecho reír a Roco', 'Has probado las dos'),
  caras: E('Has consolado a Roco', 'Has hecho el abrazo', 'Has ayudado a Roco'),
  atasco: E('Has escuchado todo el cuento', 'Has esperado tu turno'),
  puente: E('Has puesto la piedra', 'Has construido un puente', 'Has construido algo distinto', 'Has pensado una solución'),
  canta: E('Has cantado conmigo', 'Has hecho los gestos'),
  cartas: E('Has ordenado las cartas', 'Has llevado la carta', 'Has sonreído a Chispa'),
  tienda: E('Has probado las dos', 'Has dejado sitio', 'Has esperado tu turno'),
  album: E('Has mirado cada dibujo', 'Has jugado conmigo'),
  teatro: E('Has decidido cómo seguía', 'Has invitado a tu muñeco', 'Has hecho reír a Roco'),
  misiones: E('Has buscado con mucha paciencia', 'Has ayudado a Roco', 'Has pensado una solución'),
  rincon: E('Has tocado las estrellas', 'Has esperado a que se encendieran'),
}
const COMODINES = E('Has jugado conmigo', 'Has escogido tú', 'Has seguido aunque', 'Has probado algo nuevo')

/** El elogio número n para este juego: primero los suyos y, entre medias, alguno general. */
export function elogioPara(juego: string, n: number): string {
  const lista = [...(ELOGIOS_POR_JUEGO[juego] ?? []), ...COMODINES]
  return lista[n % lista.length]
}

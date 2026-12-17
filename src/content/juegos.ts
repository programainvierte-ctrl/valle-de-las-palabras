/** Textos de los juegos para la franja del adulto. Pausas con « · ». */

export type Prenda = { id: string; nombre: string; color: string; parte: 'cabeza' | 'cuello' | 'pies' | 'mano' | 'cuerpo' }

/** Pares de prendas del armario de Lía (elegir entre dos). */
export const PARES_ARMARIO: [Prenda, Prenda][] = [
  [{ id: 'botas-verdes', nombre: 'las botas verdes', color: '#8db36b', parte: 'pies' }, { id: 'botas-amarillas', nombre: 'las amarillas', color: '#f7dc7a', parte: 'pies' }],
  [{ id: 'gorro-rosa', nombre: 'el gorro rosa', color: '#f4a6c0', parte: 'cabeza' }, { id: 'gorro-azul', nombre: 'el azul', color: '#a9d3f0', parte: 'cabeza' }],
  [{ id: 'bufanda-lila', nombre: 'la bufanda lila', color: '#c9b3e6', parte: 'cuello' }, { id: 'bufanda-naranja', nombre: 'la naranja', color: '#f7c59f', parte: 'cuello' }],
  [{ id: 'paraguas-rosa', nombre: 'el paraguas rosa', color: '#d96f98', parte: 'mano' }, { id: 'paraguas-verde', nombre: 'el verde', color: '#5f8a45', parte: 'mano' }],
  [{ id: 'capa-estrellas', nombre: 'la capa de estrellas', color: '#2e3a66', parte: 'cuerpo' }, { id: 'capa-flores', nombre: 'la de flores', color: '#f4a6c0', parte: 'cuerpo' }],
  [{ id: 'flor-pelo', nombre: 'la flor', color: '#f7dc7a', parte: 'cabeza' }, { id: 'lazo-pelo', nombre: 'el lazo', color: '#d96f98', parte: 'cabeza' }],
  [{ id: 'botas-rosas', nombre: 'las botas rosas', color: '#f4a6c0', parte: 'pies' }, { id: 'botas-lilas', nombre: 'las lilas', color: '#c9b3e6', parte: 'pies' }],
  [{ id: 'gafas-sol', nombre: 'las gafas de sol', color: '#4a3b47', parte: 'cabeza' }, { id: 'corona-flores', nombre: 'la corona de flores', color: '#f4a6c0', parte: 'cabeza' }],
]

export const armario = {
  inicio: (lia: string) => `${lia} no sabe · qué ponerse hoy.`,
  eleccion: (a: Prenda, b: Prenda) => `¿${cap(a.nombre)} · o ${b.nombre}?`,
  comentario: (p: Prenda) => `Mmm · ${p.nombre.replace(/^las? |^el /, '')} · qué bonito.`,
  comentarios: ['Anda · se lo ha puesto.', 'Mira · le queda genial.', 'Ahora sí · está lista.'],
  final: (lia: string) => `${lia} ya está vestida. · Se va al jardín · a regar sus flores.`,
}

export const puente = {
  inicio: (roco: string) => `${roco} quiere cruzar el río. · Vamos a hacer un puente.`,
  comentarios: [
    'Has puesto · la piedra grande.', 'Anda · un tronco largo.', 'Mira · una cuerda para agarrarse.', 'Ese puente · está quedando enorme.',
    'Ahí va · otra piedra redonda.', 'Qué puente · tan fuerte.',
  ],
  final: (roco: string) => `${roco} cruza el puente · y saluda desde el otro lado.`,
  nota: 'Comenta lo que hace, sin dirigir. Cualquier puente aguanta.',
}

export const canta = {
  inicio: 'Primero canto yo · luego cantamos juntos.',
  nota: 'Da igual afinar. Canta con calma y deja que se una cuando quiera.',
  eco: 'Versión eco: canta un verso · y espera por si quiere cantarlo ella.',
}

export const rincon = {
  inicio: 'Se hace de noche en el valle.',
  comentarios: ['Mira · otra estrella encendida.', 'Las pompas · flotan y flotan.', 'Los amigos · bostezan.'],
  despedida: 'Buenas noches · valle.',
}

export const saltitos = {
  // TODO(logopeda): cómo se hacen los atascos a propósito y qué palabras usar lo decide la logopeda.
  inicio: (roco: string) => `${roco} juega a decir palabras · a saltitos.`,
  turnoAdulto: (palabra: string) => `Haz que la marioneta diga «${palabra}» · a saltitos, como os ha enseñado la logopeda.`,
  reaccion: 'Sonríe · espera con calma · y sigue jugando.',
  nota: 'Ella se suma solo si quiere. Si no le apetece, seguid con otra carta.',
  normalizar: 'A veces las palabras · van a saltitos. · No pasa nada.',
  palabras: ['gato', 'perro', 'pato', 'pan', 'mamá', 'papá', 'pelota', 'luna', 'casa', 'flor', 'sol', 'agua'],
}

export const sesion = {
  saludo: (lia: string) => `${lia} se despierta. · ¡Buenos días · valle!`,
  invitado: '¿Quién viene hoy a jugar? · Si quieres · trae a un muñeco.',
  invitadoSaludo: 'Hola · invitado. · Siéntate aquí · con nosotros.',
  atardecer: 'Está atardeciendo. · Vamos al rincón · de las estrellas.',
  diaDificil: 'Hoy toca jugar y escuchar. Mañana será otro día.',
  pegatina: '¡Una pegatina · para el álbum!',
}

export const MISIONES: string[] = [
  'Busca algo blandito · y tráeselo a Roco.',
  'Busca algo rosa · y enséñaselo a Lía.',
  'Busca un calcetín · para Calma.',
  'Trae algo que haga ruido · para Chispa.',
  'Busca un juguete · que tenga ruedas.',
  'Trae una cuchara · para la merienda.',
  'Busca algo redondo · como la luna.',
  'Trae a tu peluche favorito · a ver el valle.',
  'Busca algo verde · como el bosque.',
  'Trae un libro · para Calma.',
]

function cap(s: string) { return s.charAt(0).toUpperCase() + s.slice(1) }

/** Todo lo de arriba, aplanado, para el guardián de contenido (con nombres de ejemplo). */
export const TEXTOS_JUEGOS: string[] = [
  armario.inicio('Lía'), ...PARES_ARMARIO.flatMap(([a, b]) => [armario.eleccion(a, b), armario.comentario(a), armario.comentario(b)]),
  ...armario.comentarios, armario.final('Lía'),
  puente.inicio('Roco'), ...puente.comentarios, puente.final('Roco'),
  canta.inicio, canta.eco,
  rincon.inicio, ...rincon.comentarios, rincon.despedida,
  saltitos.inicio('Roco'), saltitos.reaccion, saltitos.normalizar,
  ...Object.values(sesion).map((f) => (typeof f === 'function' ? f('Lía') : f)), ...MISIONES,
]

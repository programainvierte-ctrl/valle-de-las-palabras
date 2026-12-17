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

export const compas = {
  nombre: 'Bip habla a compás',
  inicio: 'Bip da cuerda · a su manivela. · ¡Clic · clic · clic!',
  nota: 'Hablad también a compás, como os ha enseñado la logopeda: sílabas enlazadas y entonación natural. Si acaba de atascarse, hoy no: elegid otro juego.',
  // TODO(logopeda): frases y temas de cada escalón; la logopeda decide cuáles usar.
  imitar: ['Mi gato come.', 'El sol sale.', 'Bip tiene cuerda.', 'Me gusta el pan.', 'La luna duerme.', 'El pato nada.'],
  dibujos: [
    { id: 'gato', frase: 'Es un gato.' }, { id: 'pato', frase: 'Es un pato.' }, { id: 'sol', frase: 'Sale el sol.' },
    { id: 'pan', frase: 'Me como el pan.' }, { id: 'flor', frase: 'Una flor rosa.' }, { id: 'pelota', frase: 'Tiro la pelota.' },
  ],
  temas: ['¿Qué hemos merendado hoy?', '¿A qué jugamos en el parque?', '¿Cómo es tu peluche?', '¿Qué hace un perro?'],
  elogio: '¡Qué bien a compás!',
  fin: 'Bip se queda · sin cuerda. · ¡Hasta mañana!',
}

export const sesion = {
  saludo: (lia: string) => `${lia} se despierta. · ¡Buenos días · valle!`,
  invitado: '¿Quién viene hoy a jugar? · Si quieres · trae a un muñeco.',
  invitadoSaludo: 'Hola · invitado. · Siéntate aquí · con nosotros.',
  atardecer: 'Ya salen las estrellas. · Vamos a su rincón · a verlas.',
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
  'Busca algo suave · como una nube.',
  'Trae un cojín · para que Roco se siente.',
  'Busca algo amarillo · como el sol.',
  'Trae un vaso · para darle agua a Lía.',
  'Busca una cosa pequeñita · que quepa en tu mano.',
  'Trae un zapato · y enséñaselo a Chispa.',
  'Busca algo azul · como el estanque.',
  'Trae una manta · para tapar a Calma.',
  'Busca tu cepillo · y enséñaselo a Roco.',
  'Trae una fruta · de la cocina.',
  'Busca algo que brille · como una estrella.',
  'Trae un gorro · para Lía.',
  'Busca algo muy grande · y señálalo.',
  'Trae un coche de juguete · para dar un paseo.',
  'Busca una foto · de alguien que quieres.',
  'Trae una pinza · o un clip · para Chispa.',
  'Busca algo que huela bien · y huélelo con papá o mamá.',
  'Trae dos calcetines · que sean iguales.',
  'Busca algo de madera · y tócalo.',
  'Trae una pelota · y hazla rodar.',
  'Busca algo frío · y algo calentito.',
  'Trae un muñeco · y preséntaselo a los amigos.',
  'Busca una cosa roja · para la tienda.',
  'Trae un cuento · y elige una página.',
  'Busca algo que tenga botones.',
  'Trae una toalla · y haz una capa.',
  'Busca la ventana · y mira qué se ve.',
  'Trae algo para dibujar · y haz un garabato para Roco.',
  'Busca algo blando · para hacer una cama a tu peluche.',
  'Dale un abrazo · a quien juega contigo.',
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
  compas.inicio, ...compas.imitar, ...compas.dibujos.map((d) => d.frase), ...compas.temas, compas.elogio, compas.fin,
  ...Object.values(sesion).map((f) => (typeof f === 'function' ? f('Lía') : f)), ...MISIONES,
]

export const merienda = {
  inicio: 'Preparamos la merienda · por turnos.',
  sirvo: (cosa: string) => `Yo sirvo · ${cosa}.`,
  turnoNina: 'Ahora te toca a ti. · Espera y mírala.',
  invitado: '¿Qué querrá merendar · tu invitado?',
  final: 'Todos tienen merienda. · ¡Qué rica!',
}

export const veoVeo = {
  inicio: 'Hay cosas escondidas · en el jardín.',
  final: 'Lo hemos encontrado todo.',
}

export const nenufares = {
  inicio: 'La ranita quiere cruzar. · Quien tiene la concha · dice algo · o toca.',
  turnoAdulto: (cosa: string) => `Mira · ${cosa}.`,
  turnoNina: 'Tiene la concha. · Silencio y mirada.',
  final: '¡La ranita ha cruzado!',
  nota: 'Hablar sin concha no pasa nada: la concha solo marca el turno.',
}

export const ritmos = {
  nombre: 'Los animales del estanque',
  inicio: 'Los animales del estanque · van a pasear.',
  tortuga: 'La tortuga · va lenta · lenta.',
  conejo: 'El conejo · va ligero · saltando.',
  pato: 'El pato · va balanceándose.',
  siesta: '¿Quién se echa la siesta?',
  nota: 'Imitadlo con el cuerpo. En este juego no se habla de cómo habla ella.',
}

export const caras = {
  eventos: [
    { id: 'miel', texto: 'A Roco · se le ha caído la miel.', emocion: 'triste', palabra: 'Roco está · un poco triste.' },
    { id: 'flor', texto: 'Roco · ha encontrado una flor.', emocion: 'contento', palabra: 'Roco está · contento.' },
    { id: 'ruido', texto: '¡Pum! · Un ruido en el bosque.', emocion: 'sorprendido', palabra: 'Roco está · sorprendido.' },
    { id: 'torre', texto: 'Se ha caído · la torre de Roco.', emocion: 'enfadado', palabra: 'Roco está · un poco enfadado.' },
  ],
  abrazo: 'Roco se da · un abrazo de oso. · Y ya está mejor.',
  // TODO(logopeda): el documento proponía también «soplar despacio una hoja». Se ha dejado fuera para no asociar el soplido con hablar.
  final: 'Roco se siente bien · y vuelve a jugar.',
}

/** Cuento de Roco (juego 8): se lee narrado, sin imitar el atasco. */
export const atasco = {
  escenas: [
    'Roco es el oso · más fuerte del valle. · Puede levantar un tronco · con una pata.',
    'Un día · fue a la tienda de la abeja · a pedir miel.',
    'Quiso decir «miel» · y la palabra · se le quedó atascada.',
    'Sus amigos · le miraron con cariño · y esperaron.',
    'Y la palabra salió. · Roco se rio: · «A veces mis palabras · van a saltitos. · No pasa nada».',
    'Y se comió la miel · con sus amigos.',
  ],
  frasesOpcional: 'Yo siempre te espero.',
  nota: 'Léelo narrado, sin imitar el atasco. La frase final es opcional.',
}

export const cartas = {
  inicio: 'Chispa trae cartas. · ¿A qué casa las llevamos?',
  hueco: 'Esta carta es · para…',
  entrega: (quien: string) => `¡${quien} · está contento!`,
  final: 'Todas las cartas · entregadas.',
}

export const tesoro = {
  leer: 'Este es tu tesoro. · Cada flor · es un día · que hemos jugado juntos.',
  comentario: '¿Cuál te gusta más?',
  colores: 'Si tocas a Lía o a Roco · cambian de color. · Cada día de juego · trae un color nuevo.',
}

export const tienda = {
  inicio: 'Abrimos la tiendecita. · Tú decides qué se vende.',
  pedir: (cosa: string) => `Quiero · ${cosa}.`,
  elegir: (a: string, b: string) => `¿Te llevas ${a} · o ${b}?`,
  pagar: 'Aquí tienes · una concha.',
  cambio: 'Ahora · vendo yo.',
  invitado: 'Tu invitado · quiere comprar.',
  final: 'Cerramos la tienda. · ¡Hasta mañana!',
}

export const album = {
  inicio: 'Vamos a ver · tus fotos.',
  comentarios: ['Aquí estabas · tan contenta.', 'Mira · qué bonito.', 'Anda · me acuerdo de este día.'],
  sinFotos: 'Aún no hay fotos. Podéis añadirlas en la Zona de mayores → Ajustes → Álbum.',
}

export const teatro = {
  inicio: 'Se abre el telón.',
  nota: 'Tu marioneta escucha más que habla. Sin guion: lo dirige ella.',
  comentarios: ['Mi marioneta · te está escuchando.', 'Anda · qué pasa ahora.', 'Me encanta · esta historia.'],
}

export const misiones = {
  espera: 'Roco espera aquí · con calma.',
  vuelta: '¡Enséñaselo a Roco!',
  nota: 'Sin tiempo límite. Hablad del objeto real.',
}

/** Cartas de los personajes (§11.1): cariño por el rato juntos, no por resultados. */
export const CARTAS_PERSONAJES: { de: 'lia' | 'calma' | 'roco' | 'chispa'; texto: string }[] = [
  { de: 'lia', texto: 'Hoy me ha encantado jugar contigo. Mis flores te mandan un beso.' },
  { de: 'lia', texto: 'Gracias por ayudarme a elegir la ropa. Me siento muy guapa.' },
  { de: 'lia', texto: 'He plantado una flor nueva pensando en ti. Es rosa, como te gusta.' },
  { de: 'lia', texto: 'Qué bien lo pasamos juntas. Mañana te enseño mi jardín.' },
  { de: 'lia', texto: 'Me gusta mucho cuando vienes al castillo. Es más bonito contigo.' },
  { de: 'lia', texto: 'He guardado tu pegatina en un sitio especial. Gracias por venir.' },
  { de: 'lia', texto: 'Hoy hemos merendado juntas. Ha sido la mejor merienda.' },
  { de: 'lia', texto: 'Mi corona de hojas está más verde desde que juegas conmigo.' },
  { de: 'calma', texto: 'Me ha gustado mucho contar el cuento contigo. Tienes muy buenas ideas.' },
  { de: 'calma', texto: 'El estanque está más alegre cuando vienes. Gracias por el rato.' },
  { de: 'calma', texto: 'He guardado tu cuento en mi caparazón. Lo leeré esta noche.' },
  { de: 'calma', texto: 'Qué bien escuchas. Me encanta estar contigo.' },
  { de: 'calma', texto: 'La ranita dice que eres su amiga. Y yo también.' },
  { de: 'calma', texto: 'Hoy me he reído mucho. Vuelve cuando quieras.' },
  { de: 'calma', texto: 'Mis gafas se han puesto contentas de verte. Gracias por jugar.' },
  { de: 'roco', texto: 'Gracias por el puente. Es el más fuerte del valle.' },
  { de: 'roco', texto: 'Te mando un abrazo de oso. Grande, grande.' },
  { de: 'roco', texto: 'Hoy me lo he pasado genial contigo. Eres muy buena amiga.' },
  { de: 'roco', texto: 'Me ha encantado que vinieras al bosque. Los árboles te saludan.' },
  { de: 'roco', texto: 'He guardado un poco de miel para ti. Para la próxima vez.' },
  { de: 'roco', texto: 'Contigo jugar es más divertido. Gracias por el rato.' },
  { de: 'roco', texto: 'Mi bufanda dice que hoy ha sido un día bonito.' },
  { de: 'chispa', texto: 'Hoy he volado muy contenta. Gracias por cantar conmigo.' },
  { de: 'chispa', texto: 'Te dejo una estrella en el cielo del valle. Es tuya.' },
  { de: 'chispa', texto: 'Me ha gustado mucho repartir cartas contigo. Eres una gran mensajera.' },
  { de: 'chispa', texto: 'Las nubes dicen que eres muy simpática. Y yo también lo creo.' },
  { de: 'chispa', texto: 'He hecho un rizo en el cielo pensando en ti.' },
  { de: 'chispa', texto: 'Qué rato tan bonito. Vuelvo mañana con más estrellas.' },
  { de: 'chispa', texto: 'Gracias por jugar conmigo. Me lo he pasado de maravilla.' },
  { de: 'chispa', texto: 'Esta carta lleva un beso de dragoncita. Muy suave.' },
]

export const TEXTOS_FASE5: string[] = [
  ...Object.values(merienda).map((f) => (typeof f === 'function' ? f('una pera') : f)), veoVeo.inicio, veoVeo.final, nenufares.inicio, nenufares.turnoAdulto('una rana'), nenufares.turnoNina, nenufares.final, nenufares.nota,
  ...Object.values(ritmos), ...caras.eventos.flatMap((e) => [e.texto, e.palabra]), caras.abrazo, caras.final,
  ...atasco.escenas, atasco.frasesOpcional, cartas.inicio, cartas.hueco, cartas.entrega('Roco'), cartas.final,
  ...Object.values(tesoro), ...Object.values(tienda).map((f) => (typeof f === 'function' ? f('un pan', 'una pera') : f)), album.inicio, ...album.comentarios, teatro.inicio, ...teatro.comentarios,
  misiones.espera, misiones.vuelta, ...CARTAS_PERSONAJES.map((c) => c.texto),
]

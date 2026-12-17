import { silabas } from '../coach/silabas'

/**
 * Vocabulario ilustrado (§14): 200 palabras en 10 temas, cosas concretas y familiares a los 3 años.
 * No se eligen por sonidos «fáciles» o «difíciles». Cada una lleva su número de sílabas y una pista
 * que sirve para el «Veo, veo» y para las frases con hueco (el hueco siempre al final, respuesta de una palabra).
 * Los dibujos son los emojis del propio iPad: no se descarga nada.
 */
export interface Palabra {
  id: string
  tema: Tema
  dibujo: string
  articulo: string
  nombre: string
  pista: string
  silabas: number
}

export const TEMAS = {
  granja: 'Animales de casa y de granja',
  mundo: 'Animales del mundo y bichitos',
  comida: 'Comida',
  casa: 'La casa',
  ropa: 'La ropa',
  juguetes: 'Juguetes y música',
  vehiculos: 'Cosas que nos llevan',
  naturaleza: 'El cielo y el campo',
  cuerpo: 'El cuerpo',
  calle: 'La calle y la fiesta',
} as const
export type Tema = keyof typeof TEMAS

// dibujo | artículo | nombre | pista
const TABLA: Record<Tema, string> = {
  granja: `
🐱|un|gato|hace miau
🐶|un|perro|mueve la cola
🐰|un|conejo|tiene las orejas largas
🐮|una|vaca|hace mu
🐷|un|cerdo|tiene el rabo rizado
🐴|un|caballo|galopa por el campo
🐑|una|oveja|tiene mucha lana
🐔|una|gallina|pone huevos
🐥|un|pollito|hace pío, pío
🦆|un|pato|nada en el agua
🐭|un|ratón|come queso
🐐|una|cabra|sube por las rocas
🐓|un|gallo|canta por la mañana
🐦|un|pájaro|vuela y canta
🐟|un|pez|vive en el agua
🐹|un|hámster|guarda comida en los mofletes
🦃|un|pavo|abre la cola como un abanico
🦢|un|cisne|tiene el cuello muy largo
🕊️|una|paloma|vive en la plaza
🐢|una|tortuga|lleva su casa encima`,
  mundo: `
🦁|un|león|tiene una melena grande
🐘|un|elefante|tiene trompa
🦒|una|jirafa|tiene el cuello larguísimo
🐵|un|mono|come plátanos
🐯|un|tigre|tiene rayas
🦓|una|cebra|es blanca y negra
🐧|un|pingüino|vive en el hielo
🐳|una|ballena|echa agua por arriba
🐬|un|delfín|salta en el mar
🐙|un|pulpo|tiene ocho patas
🦀|un|cangrejo|anda de lado
🐸|una|rana|hace croac
🦋|una|mariposa|tiene alas de colores
🐝|una|abeja|hace bzzz
🐞|una|mariquita|es roja con puntitos
🐌|un|caracol|lleva su casa a cuestas
🐜|una|hormiga|es muy pequeñita
🦉|un|búho|se despierta de noche
🦊|un|zorro|tiene la cola peluda
🐿️|una|ardilla|guarda nueces`,
  comida: `
🍎|una|manzana|es roja y crujiente
🍌|un|plátano|es amarillo y se pela
🍐|una|pera|es verde y dulce
🍓|una|fresa|es roja con pepitas
🍊|una|naranja|da zumo
🍇|unas|uvas|van en racimo
🍉|una|sandía|es verde por fuera y roja por dentro
🍅|un|tomate|es rojo y redondo
🥕|una|zanahoria|le gusta al conejo
🍞|el|pan|se unta con mantequilla
🧀|el|queso|le gusta al ratón
🥚|un|huevo|lo pone la gallina
🥛|la|leche|es blanca y se bebe
🍪|una|galleta|se moja en la leche
🍰|una|tarta|lleva velas en el cumpleaños
🍦|un|helado|está muy frío
🍕|una|pizza|se corta en trozos
🍲|la|sopa|se come con cuchara
🍚|el|arroz|es blanco y de granitos
🍯|la|miel|la hacen las abejas`,
  casa: `
🏠|una|casa|tiene puerta y tejado
🚪|una|puerta|se abre y se cierra
🪟|una|ventana|sirve para mirar fuera
🛏️|una|cama|sirve para dormir
🪑|una|silla|sirve para sentarse
🛋️|un|sofá|es blandito y cabemos todos
🔑|una|llave|abre la puerta
⏰|un|reloj|hace tic, tac
💡|una|bombilla|da luz
📱|un|teléfono|sirve para llamar a la abuela
📺|la|tele|tiene dibujos
📖|un|libro|tiene cuentos dentro
🥄|una|cuchara|sirve para la sopa
🍽️|un|plato|se pone en la mesa
☕|una|taza|tiene un asa
🧹|una|escoba|sirve para barrer
🧺|una|cesta|guarda la ropa
🧼|el|jabón|hace espuma
🛁|una|bañera|se llena de agua y de pompas
🪞|un|espejo|nos enseña la cara`,
  ropa: `
👕|una|camiseta|se pone por la cabeza
👖|un|pantalón|tiene dos piernas
👗|un|vestido|da vueltas al girar
🧥|un|abrigo|quita el frío
🧦|unos|calcetines|van en los pies
👟|una|zapatilla|sirve para correr y saltar
🥾|una|bota|pisa los charcos
👞|un|zapato|se ata con cordones
👡|una|sandalia|se lleva en verano
🩴|una|chancla|se lleva a la playa
🧢|una|gorra|tapa el sol
👒|un|sombrero|va en la cabeza
🧣|una|bufanda|abriga el cuello
🧤|unos|guantes|abrigan las manos
👓|unas|gafas|van en la nariz
🕶️|unas|gafas de sol|se llevan cuando hay mucho sol
🎒|una|mochila|se lleva a la espalda
☂️|un|paraguas|se abre cuando llueve
👑|una|corona|la llevan las reinas y los reyes
🎀|un|lazo|se pone en el pelo`,
  juguetes: `
⚽|una|pelota|rueda y bota
🎈|un|globo|se infla y flota
🧸|un|osito|es de peluche
🪁|una|cometa|vuela con el viento
🪀|un|yoyó|sube y baja
🎲|un|dado|tiene puntitos
🧩|un|puzle|tiene muchas piezas
🪆|una|muñeca|tiene otra dentro
🤖|un|robot|hace bip, bip
🪣|un|cubo|se llena de arena
🥁|un|tambor|hace pom, pom
🎸|una|guitarra|tiene cuerdas
🎺|una|trompeta|hace tararí
🎹|un|piano|tiene teclas blancas y negras
🎻|un|violín|se toca con un arco
🖍️|una|pintura|sirve para colorear
✏️|un|lápiz|sirve para dibujar
✂️|unas|tijeras|cortan papel
🖌️|un|pincel|pinta con agua y color
🎁|un|regalo|viene envuelto`,
  vehiculos: `
🚗|un|coche|tiene cuatro ruedas
🚌|un|autobús|lleva a mucha gente
🚂|un|tren|hace chucu, chucu
✈️|un|avión|vuela por el cielo
⛵|un|barco|flota en el mar
🚲|una|bici|tiene pedales
🏍️|una|moto|tiene dos ruedas y hace brum
🚚|un|camión|lleva cosas grandes
🚜|un|tractor|trabaja en el campo
🚑|una|ambulancia|hace nino, nino
🚒|un|camión de bomberos|lleva una escalera larga
🚓|un|coche de policía|tiene luces azules
🚕|un|taxi|te lleva a donde le pidas
🚁|un|helicóptero|tiene hélices que giran
🚀|un|cohete|sube hasta la luna
🛴|un|patinete|se empuja con un pie
🛹|un|monopatín|es una tabla con ruedas
🛶|una|canoa|se mueve remando
🛷|un|trineo|se desliza por la nieve
🚇|el|metro|va por debajo de la calle`,
  naturaleza: `
☀️|el|sol|da calor
🌙|la|luna|sale de noche
⭐|una|estrella|brilla en el cielo
☁️|una|nube|parece de algodón
🌧️|la|lluvia|moja la calle
🌈|el|arcoíris|tiene muchos colores
❄️|la|nieve|es blanca y fría
⛄|un|muñeco de nieve|tiene una zanahoria de nariz
⚡|un|rayo|ilumina el cielo en la tormenta
🔥|el|fuego|calienta mucho
🌸|una|flor|huele bien
🌻|un|girasol|mira al sol
🌹|una|rosa|tiene pinchos
🌳|un|árbol|da sombra
🍃|una|hoja|cae del árbol
🍄|una|seta|crece en el bosque
🌵|un|cactus|pincha
⛰️|una|montaña|es muy alta
🌊|una|ola|va y viene en el mar
🪨|una|piedra|es dura y pesa`,
  cuerpo: `
👁️|un|ojo|sirve para mirar
👃|la|nariz|sirve para oler
👄|la|boca|sirve para comer y dar besos
👂|una|oreja|sirve para oír
✋|una|mano|tiene cinco dedos
🦶|un|pie|va dentro del calcetín
🦵|una|pierna|sirve para saltar
💪|un|brazo|sirve para abrazar
🦷|un|diente|se lava con cepillo
👅|la|lengua|prueba el helado
❤️|el|corazón|hace pum, pum
🪥|un|cepillo|lava los dientes
🩹|una|tirita|tapa una pupa
🌡️|un|termómetro|mira si hay fiebre
🍼|un|biberón|es de los bebés
👶|un|bebé|es muy pequeñito y duerme mucho
💋|un|beso|se da con cariño
🦴|un|hueso|le gusta al perro
👆|un|dedo|sirve para señalar
👣|unas|huellas|se quedan en la arena`,
  calle: `
⛲|una|fuente|echa agua
🚦|un|semáforo|se pone verde y rojo
🏪|una|tienda|vende cosas
🏰|un|castillo|tiene torres
🌉|un|puente|cruza el río
🎪|un|circo|tiene una carpa de rayas
🎡|una|noria|da vueltas muy alto
🎠|un|tiovivo|tiene caballitos
🔔|una|campana|hace tolón, tolón
🚩|una|bandera|se mueve con el viento
⛺|una|tienda de campaña|sirve para dormir en el campo
🏖️|la|playa|tiene arena y mar
⛱️|una|sombrilla|da sombra en la playa
🏫|el|cole|tiene muchos niños y niñas
📮|un|buzón|guarda las cartas
✉️|una|carta|va dentro de un sobre
📷|una|cámara|hace fotos
🗺️|un|mapa|enseña el camino
🪅|una|piñata|está llena de sorpresas
🪄|una|varita|es de las hadas`,
}

const sinTildes = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ñ/g, 'n')
const aId = (nombre: string) => sinTildes(nombre.toLowerCase()).replace(/[^a-z]+/g, '-')

export const VOCABULARIO: Palabra[] = (Object.keys(TABLA) as Tema[]).flatMap((tema) =>
  TABLA[tema].trim().split('\n').map((linea) => {
    const [dibujo, articulo, nombre, pista] = linea.split('|')
    return { id: aId(nombre), tema, dibujo, articulo, nombre, pista, silabas: nombre.split(' ').reduce((n, w) => n + silabas(w), 0) }
  }))

const POR_ID = new Map(VOCABULARIO.map((p) => [p.id, p]))
export const palabra = (id: string): Palabra | undefined => POR_ID.get(id)
export const delTema = (tema: Tema): Palabra[] => VOCABULARIO.filter((p) => p.tema === tema)

/** «un gato», «la miel». */
export const conArticulo = (p: Palabra) => `${p.articulo} ${p.nombre}`
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Frase con hueco: el hueco al final y la respuesta en una palabra (la que nombra el dibujo). */
export const fraseHueco = (p: Palabra) => `${cap(p.pista)}. · Es ${p.articulo}…`
/** Pista del «Veo, veo». */
export const fraseVeo = (p: Palabra) => `Veo, veo · una cosa que · ${p.pista}.`
/** Comentario al encontrarla o señalarla. */
export const fraseHallazgo = (p: Palabra) => `Anda · ${conArticulo(p)}.`

/**
 * Preguntas de elección (§14): siempre entre dos cosas que se ven en pantalla.
 * Cada pareja es del mismo tema para que tenga sentido elegir.
 */
const PAREJAS: [string, string, (a: Palabra, b: Palabra) => string][] = (() => {
  const dar = (a: Palabra, b: Palabra) => `¿Le damos ${conArticulo(a)} · o ${conArticulo(b)}?`
  const llevar = (a: Palabra, b: Palabra) => `¿Nos llevamos ${conArticulo(a)} · o ${conArticulo(b)}?`
  const poner = (a: Palabra, b: Palabra) => `¿Le ponemos ${conArticulo(a)} · o ${conArticulo(b)}?`
  const ir = (a: Palabra, b: Palabra) => `¿Vamos en ${a.nombre} · o en ${b.nombre}?`
  const ver = (a: Palabra, b: Palabra) => `¿Vamos a ver ${a.articulo === 'un' || a.articulo === 'una' ? 'a ' : ''}${conArticulo(a)} · o ${b.articulo === 'un' || b.articulo === 'una' ? 'a ' : ''}${conArticulo(b)}?`
  const jugar = (a: Palabra, b: Palabra) => `¿Jugamos con ${conArticulo(a)} · o con ${conArticulo(b)}?`
  const mirar = (a: Palabra, b: Palabra) => `¿Miramos ${conArticulo(a)} · o ${conArticulo(b)}?`
  const p = (a: string, b: string, f: (a: Palabra, b: Palabra) => string): [string, string, typeof f] => [a, b, f]
  return [
    p('pera', 'pan', dar), p('manzana', 'platano', dar), p('fresa', 'galleta', dar), p('queso', 'huevo', dar), p('sopa', 'arroz', dar),
    p('tarta', 'helado', dar), p('naranja', 'uvas', dar), p('zanahoria', 'tomate', dar), p('leche', 'miel', dar), p('pizza', 'sandia', dar),
    p('gorra', 'sombrero', poner), p('bufanda', 'guantes', poner), p('bota', 'zapatilla', poner), p('corona', 'lazo', poner), p('abrigo', 'camiseta', poner),
    p('gafas', 'gafas-de-sol', poner), p('vestido', 'pantalon', poner), p('calcetines', 'sandalia', poner),
    p('coche', 'autobus', ir), p('tren', 'avion', ir), p('bici', 'patinete', ir), p('barco', 'canoa', ir), p('cohete', 'helicoptero', ir), p('tractor', 'trineo', ir),
    p('gato', 'perro', ver), p('vaca', 'caballo', ver), p('pato', 'gallina', ver), p('leon', 'elefante', ver), p('rana', 'mariposa', ver), p('pinguino', 'delfin', ver),
    p('pelota', 'globo', jugar), p('osito', 'robot', jugar), p('tambor', 'guitarra', jugar), p('puzle', 'dado', jugar), p('cometa', 'cubo', jugar),
    p('sol', 'luna', mirar), p('flor', 'arbol', mirar), p('estrella', 'nube', mirar), p('libro', 'tele', llevar), p('mochila', 'paraguas', llevar),
  ]
})()

export interface Eleccion { a: Palabra; b: Palabra; texto: string }
export const ELECCIONES: Eleccion[] = PAREJAS.map(([ia, ib, f]) => {
  const a = palabra(ia), b = palabra(ib)
  if (!a || !b) throw new Error(`Pareja con palabra desconocida: ${ia}, ${ib}`)
  return { a, b, texto: f(a, b) }
})

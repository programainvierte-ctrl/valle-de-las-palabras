/**
 * Instrucciones para los mayores: qué es cada sitio del mapa y cómo se juega cada juego.
 * Lenguaje llano, para alguien que abre la app por primera vez. La niña no lee esto.
 */
import type { Lugar } from '../games/tipos'

export interface AyudaJuego {
  /** Una frase: de qué va. */
  deQueVa: string
  /** Qué toca ella en la pantalla. */
  ella: string
  /** Qué haces tú, el adulto. */
  tu: string
  /** Cuándo se acaba. */
  fin: string
}

export const NOMBRE_LUGAR: Record<Lugar, string> = {
  castillo: 'Castillo de Lía',
  estanque: 'Estanque de Calma',
  bosque: 'Bosque de Roco',
  nubes: 'Nubes de Chispa',
  plaza: 'La plaza',
  rincon: 'A dormir',
}

export const AYUDA: Record<string, AyudaJuego> = {
  armario: {
    deQueVa: 'Lía no sabe qué ponerse. Salen dos prendas y ella elige una.',
    ella: 'Toca la prenda que quiera. Lía se la pone.',
    tu: 'Lee abajo lo que pone y nombra las dos prendas. Si ella dice cuál, genial; si solo la toca, también vale.',
    fin: 'Después de seis prendas, Lía se va vestida y ganáis una pegatina.',
  },
  merienda: {
    deQueVa: 'Servís la merienda a los cuatro amigos, por turnos.',
    ella: 'Cuando la cuchara está en su lado, toca una comida de la bandeja y va al plato de un amigo.',
    tu: 'Cuando la cuchara está en tu lado, toca tú una comida y di lo que sirves («Para Roco, una pera»). Su turno no tiene prisa.',
    fin: 'Cuando cada amigo tiene dos cosas en el plato.',
  },
  'veo-veo': {
    deQueVa: 'Hay ocho cosas por el jardín. Las buscáis juntos.',
    ella: 'Toca cualquier cosa del jardín. Todo lo que toque está bien.',
    tu: 'Lee la pista de abajo («Veo, veo… algo que…») y espera. Cuando toque algo, di lo que ha encontrado.',
    fin: 'Cuando ha tocado las ocho cosas.',
  },
  cuentos: {
    deQueVa: 'Calma, la tortuga, cuenta un cuento con láminas.',
    ella: 'Escucha y toca la lámina para pasar página. A veces elige entre dos dibujos qué pasa después.',
    tu: 'Lee el texto de abajo con calma, parando en cada punto (·). Si pone «Deja el hueco», empieza la frase y espera a que ella la termine; si no lo hace, termínala tú sin darle importancia.',
    fin: 'Al acabar el cuento («colorín colorado»).',
  },
  nenufares: {
    deQueVa: 'Una ranita cruza el estanque saltando de nenúfar en nenúfar.',
    ella: 'Cuando la concha rosa está en su lado, toca el nenúfar que brilla y la rana salta.',
    tu: 'Cuando la concha está en tu lado, di el dibujo del nenúfar que brilla y tócalo tú. Así os vais turnando: me toca, te toca.',
    fin: 'Cuando la rana llega al otro lado.',
  },
  ritmos: {
    deQueVa: 'Tres animales salen a pasear: la tortuga va con calma, el conejo corre y el pato va a su aire.',
    ella: 'Toca un animal y lo imita con el cuerpo mientras pasea (andar como la tortuga, saltar como el conejo).',
    tu: 'Imítalo con ella y comenta cómo va el animal. No hace falta hablar de cómo habla nadie.',
    fin: 'Tras seis paseos, ella elige quién se echa la siesta.',
  },
  caras: {
    deQueVa: 'A Roco, el oso, le pasan cosas y pone caras.',
    ella: 'Mira lo que le pasa y toca la cara que crea que tiene Roco. Cualquier cara vale.',
    tu: 'Lee lo que le pasa a Roco. Cuando elija, nombra la emoción y daos un abrazo de oso como propone abajo.',
    fin: 'Después de tres cosas.',
  },
  atasco: {
    deQueVa: 'Un cuento corto: a Roco se le atasca una palabra y sus amigos le esperan con cariño.',
    ella: 'Escucha y toca a Roco para pasar a la siguiente parte del cuento.',
    tu: 'Lee el cuento con naturalidad. No imites ningún atasco, solo cuéntalo. Sale como mucho una vez por semana.',
    fin: 'Al acabar el cuento.',
  },
  puente: {
    deQueVa: 'Roco quiere cruzar el río. Construís un puente.',
    ella: 'Toca troncos, piedras o cuerdas de abajo y se van colocando en el puente.',
    tu: 'Comenta lo que va poniendo («Anda, una piedra grande»). No le digas cuál poner: cualquier puente aguanta.',
    fin: 'Con seis piezas, Roco cruza.',
  },
  canta: {
    deQueVa: 'Cantáis una canción con gestos.',
    ella: 'Toca la campana y suena un trozo de la melodía. Canta y hace gestos si le apetece.',
    tu: 'Lee abajo la letra y cántala tú primero, tranquilo; luego juntos. Da igual afinar. La estrella termina la canción.',
    fin: 'Cuando toquéis la estrella.',
  },
  cartas: {
    deQueVa: 'Chispa, la dragoncita, reparte cartas con dibujos.',
    ella: 'Mira el dibujo de la carta y toca al amigo (Lía, Calma o Roco) al que se la quiere llevar. Cualquiera vale.',
    tu: 'Di el dibujo de la carta y empieza la frase de abajo («Esta carta es para…») dejándole terminarla.',
    fin: 'Después de cinco cartas.',
  },
  tienda: {
    deQueVa: 'Una tiendecita: uno vende y el otro compra, y luego os cambiáis.',
    ella: 'Toca cosas de la fila de abajo para ponerlas en el mostrador de la tienda. Para comprar, se toca lo del mostrador. La concha es el dinero.',
    tu: 'Pide cosas como en una tienda de verdad («¿Me das una manzana?») y paga con la concha. Las flechas os cambian de papel.',
    fin: 'Cuando toquéis la luna (cerrar la tienda).',
  },
  album: {
    deQueVa: 'Veis fotos de la familia que habéis añadido en la Zona de mayores.',
    ella: 'Toca la foto para pasar a la siguiente.',
    tu: 'Recordad juntos qué pasó ese día. Si no hay fotos, salen los personajes: añade fotos en Zona de mayores.',
    fin: 'Después de ocho fotos.',
  },
  teatro: {
    deQueVa: 'Un teatrillo de marionetas, sin guion.',
    ella: 'Toca la estrella para abrir el telón. Abajo saca personajes al escenario y elige cosas para la función.',
    tu: 'Cada uno mueve su personaje y habla por él. Inventad lo que queráis. El corazón termina la función.',
    fin: 'Cuando toquéis el corazón.',
  },
  misiones: {
    deQueVa: 'Una misión para hacer fuera de la pantalla.',
    ella: 'Toca la carta para abrirla.',
    tu: 'Lee la misión y hacedla juntos lejos del iPad. Al volver, ella toca a Roco.',
    fin: 'Cuando volvéis y tocáis a Roco.',
  },
  saltitos: {
    deQueVa: 'La marioneta Roco dice palabras «a saltitos» a propósito, como os ha enseñado la logopeda.',
    ella: 'Elige una carta de abajo. Después toca a Roco para pasar a la siguiente.',
    tu: 'Haz que la marioneta diga la palabra a saltitos, con cara de diversión. Ella se suma solo si quiere.',
    fin: 'Cuando se acaban las cartas.',
  },
  compas: {
    deQueVa: 'Bip, el robot, habla a compás. Solo si os lo ha indicado la logopeda.',
    ella: 'Toca a Bip para darle cuerda: sale una frase nueva.',
    tu: 'Decid la frase a compás, como os ha enseñado la logopeda.',
    fin: 'Tras seis frases.',
  },
  rincon: {
    deQueVa: 'Se hace de noche: los amigos se van a dormir. Es la forma tranquila de terminar.',
    ella: 'Toca las estrellas para encenderlas.',
    tu: 'Lee abajo con voz tranquila. Dura un minuto y medio, más o menos.',
    fin: 'Solo. Después sale una pregunta para vosotros.',
  },
}

/** Las veces que se enseña sola la explicación de un juego antes de dejarla solo en el botón «?». */
export const VECES_AYUDA_AUTOMATICA = 2

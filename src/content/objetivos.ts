/** Objetivos del adulto (§9): de uno en uno y con un máximo de tres activos. */
export const OBJETIVOS: { id: string; texto: string; corto: string }[] = [
  { id: 'despacio-yo', texto: 'Hablar yo con calma, sin prisa', corto: 'Habla tú sin prisa.' },
  { id: 'pausas', texto: 'Dejar pausas', corto: 'Deja pausas entre frases.' },
  { id: 'esperar', texto: 'Esperar dos segundos antes de contestar', corto: 'Espera dos segundos antes de contestar.' },
  { id: 'comentar', texto: 'Comentar en vez de preguntar', corto: 'Comenta en vez de preguntar.' },
  { id: 'seguir', texto: 'Seguir su juego', corto: 'Sigue su juego.' },
  { id: 'altura', texto: 'Ponerme a su altura y mirarla', corto: 'Ponte a su altura y mírala.' },
  { id: 'que-no-como', texto: 'Escuchar el qué y no el cómo', corto: 'Escucha lo que dice, no cómo lo dice.' },
  { id: 'elogiar', texto: 'Elogiar describiendo', corto: 'Elogia describiendo.' },
]
export const textoObjetivo = (id: string) => OBJETIVOS.find((o) => o.id === id)?.corto ?? id

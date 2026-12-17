/**
 * Arranques de comentario (§14): afirmaciones con la pausa marcada para que el adulto comente en vez de preguntar.
 * Nunca preguntas encadenadas. Se agrupan por momento del juego y la franja ofrece uno cada vez.
 */
export const COMENTARIOS = {
  mirando: [
    'Anda · mira eso.', 'Mira · qué bonito.', 'Vaya · eso no lo había visto.', 'Mmm · me gusta ese.', 'Anda · tiene muchos colores.',
    'Mira · es muy pequeñito.', 'Vaya · qué grande es.', 'Ese · me hace gracia.', 'Anda · está escondido.', 'Mira · ahí hay otro.',
  ],
  haciendo: [
    'Lo estás poniendo · con mucho cuidado.', 'Anda · lo has puesto ahí.', 'Has elegido · el más grande.', 'Vas colocando · uno a uno.',
    'Lo llevas · hasta el otro lado.', 'Has cogido · el rosa.', 'Lo estás moviendo · tú sola.', 'Vaya · has encontrado otro.',
    'Ahora tocas · ese de ahí.', 'Lo has dejado · justo en su sitio.',
  ],
  jugando: [
    'Estamos jugando · tú y yo.', 'Me gusta · jugar a esto contigo.', 'Qué rato · tan bueno.', 'A mí me toca · esperar un poquito.',
    'Yo te miro · mientras eliges.', 'Tengo tiempo · todo el del mundo.', 'Me lo estoy pasando · muy bien.', 'Aquí estoy · contigo.',
    'Tú mandas · en este juego.', 'Yo te sigo · a donde vayas.',
  ],
  imaginando: [
    'A lo mejor · tiene hambre.', 'Creo que · está contento.', 'Parece que · se va de paseo.', 'Igual · tiene sueño.', 'Me parece que · busca a su amigo.',
    'Yo creo que · le gusta la música.', 'Puede que · vaya a la playa.', 'Seguro que · le gusta el rosa.', 'A lo mejor · quiere un abrazo.', 'Parece que · nos está mirando.',
  ],
  recordando: [
    'Me acuerdo · de este día.', 'Aquí estábamos · todos juntos.', 'Ese día · hacía sol.', 'Mira · estabas riéndote.', 'Anda · ahí está la abuela.',
    'Aquí · eras más pequeña.', 'Ese sitio · me gusta mucho.', 'Qué día · tan bonito fue.', 'Mira · llevabas tu gorro.', 'Ahí · estabas muy a gusto.',
  ],
  cerrando: [
    'Ya casi · hemos terminado.', 'Lo hemos hecho · entre los dos.', 'Ha quedado · precioso.', 'Me ha gustado · mucho.', 'Qué bien · ha salido.',
    'Los amigos · están contentos.', 'Ahora · un ratito de calma.', 'Mira · todo en su sitio.', 'Se despiden · con la mano.', 'Me ha encantado · jugar contigo.',
  ],
} as const

export type Momento = keyof typeof COMENTARIOS
export const TODOS_LOS_COMENTARIOS: string[] = Object.values(COMENTARIOS).flat()
/** El comentario número n de ese momento (va rotando). */
export const comentario = (m: Momento, n: number): string => COMENTARIOS[m][n % COMENTARIOS[m].length]

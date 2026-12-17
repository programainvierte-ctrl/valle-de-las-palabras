/** Textos de la Zona de mayores. No pasan por el guardián de la niña, pero siguen R10 (tono calmado). */

export const AVISO =
  'Esta app no es un producto sanitario ni está validada clínicamente. Ofrece información general y no sustituye la valoración de una logopeda. No escucha ni puntúa su habla: quien ayuda sois vosotros.'

export const RECOMENDACION_LOGOPEDA =
  'Si en la familia alguien tartamudea desde niño, si lleva más de 6–12 meses sin ir claramente a menos, o si la veis hacer fuerza o pasarlo mal al hablar, lo recomendable es pedir ya una valoración con una logopeda especializada en tartamudez infantil.'

export const BIENVENIDA = {
  queEs: {
    titulo: 'Qué es y qué no es',
    texto: [
      'Un rato de juego de 5 a 15 minutos para jugar juntos: la tablet crea una situación tranquila y os sugiere qué decir, cuándo esperar y cómo elogiar.',
      'Un botón de Tiempo Especial para jugar sin tablet, y una zona para anotar cómo va su habla y entender su evolución.',
      'No es un tratamiento, no sustituye a la logopeda y no promete nada. Ningún dato sale de este iPad.',
    ],
  },
  instalacion: [
    'Si estás en Safari: pulsa Compartir → Añadir a pantalla de inicio, y abre la app desde su icono. Lo que se anota en Safari no aparece en la app instalada.',
    'Para que no se salga del juego, usa Acceso guiado: Ajustes del iPad → Accesibilidad → Acceso guiado → activar. Luego, con la app abierta, pulsa tres veces el botón lateral (o el botón de inicio) y pulsa Iniciar.',
  ],
}

export const ANCLAS_SR: Record<number, string> = {
  0: 'Sin tartamudeo',
  1: 'Extremadamente leve',
  10: 'Extremadamente grave (lo más grave que puedas imaginar)',
  // TODO(logopeda): descripciones orientativas de los valores 2 a 9. No se inventan.
}

export const AYUDA_SR = 'Piensa en cómo ha hablado hoy la mayor parte del tiempo.'

export const LECTURA_TENDENCIA: Record<string, string> = {
  'a-menos': 'En las últimas cuatro semanas la tendencia va a menos.',
  'se-mantiene': 'En las últimas cuatro semanas la tendencia se mantiene.',
  'a-mas': 'En las últimas cuatro semanas la tendencia va a más.',
  'pocos-datos': 'Aún hay pocos días anotados para ver una tendencia. Hacen falta al menos diez en las últimas cuatro semanas.',
}

export const NOTA_TENDENCIA = 'La tartamudez sube y baja de un día a otro: mira semanas, no días.'

export const CONTEXTO_MESES =
  'La mayoría de las recuperaciones llegan entre 1 y 3 años después del inicio, y algunas más tarde. Seguir tartamudeando a los pocos meses es lo habitual.'

export const ENFOQUES = {
  base: { nombre: 'Base', texto: 'Juegos con guía indirecta, Tiempo Especial, registro, patrones y lecciones. Seguro sin logopeda.' },
  indirecto: { nombre: 'Indirecto con logopeda', texto: 'Para familias en RESTART-DCM o Palin PCI: objetivos semanales que elige ella, Tiempo Especial ampliado y, solo si ella lo indica, juegos de atascos a propósito.' },
  lidcombe: { nombre: 'Lidcombe con logopeda', texto: 'Para familias en el Programa Lidcombe: sesión de práctica, banco de frases de feedback, contadores y criterios de Fase 2.' },
  westmead: { nombre: 'Westmead con logopeda', texto: 'Para familias en el Programa Westmead: juego de habla a compás, contador de prácticas y registro de avisos.' },
} as const

export const AVISO_CON_LOGOPEDA =
  'Estas herramientas pertenecen a programas que requieren formación y supervisión de una logopeda. Las guías de Lidcombe y de Westmead advierten de que no están pensadas para que los padres las apliquen sin un clínico. ¿Os lo ha indicado vuestra logopeda?'

export const SIN_CULPA = 'Volvemos cuando queráis.'
export const ACERCA_DE =
  'El Valle de las Palabras es una herramienta de apoyo hecha para una familia. No existe ningún estudio sobre esta app. Se basa en manuales y guías publicados (Programa Lidcombe, RESTART-DCM, Palin PCI, Programa Westmead, Stuttering Foundation, Fundación Española de la Tartamudez y OMS).'

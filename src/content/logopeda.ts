/**
 * Textos de las herramientas «con logopeda» (§10.6). Solo para adultos y solo
 * visibles cuando el enfoque está activado con confirmación. Las frases
 * marcadas TODO(logopeda) son ejemplos que la logopeda debe revisar o cambiar.
 */

export const LIDCOMBE = {
  intro: 'Herramientas del Programa Lidcombe. Usadlas solo como os haya enseñado vuestra logopeda; ella decide el nivel, las palabras y cuándo cambiar.',
  practica: [
    'Un rato de práctica al día: unos 15 minutos, o dos ratos más cortos.',
    'Elegid juegos al nivel que fije la logopeda. En la sesión, el ♥ de la franja suma un comentario de habla suave.',
    'Si ella lo ha activado, mantener pulsado el ♥ suma un comentario sobre un atasco: no hace nada en pantalla, solo cuenta.',
  ],
  // TODO(logopeda): revisar y sustituir por las frases que use la familia en consulta.
  frasesSuave: {
    elogiar: [
      '¡Qué suave!', 'Eso ha sido muy suave.', '¡Muy bien dicho, suave!', 'Me ha encantado cómo lo has dicho.', '¡Qué habla tan suave!',
      'Eso ha salido suave, suave.', '¡Toma ya, qué suave!', 'Qué bien, todo suave.', 'Me gusta esa forma suave de contarlo.', '¡Otra frase suave!',
      'Has dicho todo eso suave. ¡Bien!', 'Suave como una nube.', '¡Qué gusto oírlo tan suave!', 'Esa ha sido suave del todo.', '¡Bravo, suave!',
    ],
    preguntar: ['¿Ha sido suave?', '¿Ha salido suave esa?', '¿Tú crees que ha sido suave?', '¿Cómo ha salido, suave?', '¿Esa era suave?', '¿Ha ido suave la frase?'],
    reconocer: ['Eso ha sido suave.', 'Suave.', 'Esa, suave.', 'Ha salido suave.', 'Todo suave.', 'Suave también.'],
  },
  // TODO(logopeda): solo aparecen si la logopeda activa el feedback de tartamudeo.
  frasesTartamudeo: {
    reconocer: ['Eso ha sido un poco a saltitos.', 'Ahí se ha atascado un poquito.', 'Esa palabra ha ido a saltitos.', 'Un saltito ahí.'],
    autocorreccion: ['¿Lo puedes decir suave?', '¿Probamos esa palabra suave?', '¿Me lo cuentas suave?', '¿Esa, suave?'],
  },
  recordatorioProporcion: 'Los comentarios de habla suave deben ser muchísimo más frecuentes que los de atasco. En un estudio de sesiones reales fueron en torno a 9 de cada 10.',
  noGusto: 'Habéis anotado que no le ha gustado. Dejad ese tipo de comentario por ahora y contádselo a la logopeda en la próxima consulta.',
  naturales: 'Comentarios en conversaciones del día a día, fuera de la práctica.',
  criterios: 'Dato para la consulta, no una decisión: el paso de fase lo decide la logopeda.',
}

export const INDIRECTO = {
  intro: 'Herramientas para familias en RESTART-DCM o Palin PCI. La logopeda elige los objetivos y qué se activa.',
  objetivos: 'Objetivos que os ha dado la logopeda (texto libre). Aparecen en «Hoy» junto a los vuestros.',
  te: 'Duración del Tiempo Especial que os ha indicado.',
  saltitos: 'Juego «Palabras a saltitos» (atascos a propósito, con humor). Solo si la logopeda lo indica.',
  estrategias: 'Tarjetas de habla de tortuga, autobús y avión en «Los animales del estanque». Escribid el texto y los ejemplos que os dé la logopeda.',
}

export const INDICADO = {
  titulo: 'Lo que os ha indicado la logopeda',
  ayuda: 'Todo esto viene apagado. Encended solo lo que ella os haya pedido; se puede tener más de una cosa a la vez.',
  saltitos: 'Marioneta con palabras a saltitos: juego «Palabras a saltitos», en el Bosque. La marioneta se atasca a propósito, con humor, y los amigos esperan con calma.',
  compas: 'Hablar a compás: juego «Bip habla a compás», en la Plaza. Encendedlo solo si la logopeda os confirma que su «hablar con ritmo» es hablar marcando las sílabas (habla a compás), y os enseña cómo.',
  compasDuda: 'Si con «hablar con ritmo, despacito» se refiere a que vosotros habléis con calma y con pausas, no hace falta encender nada: la franja de todos los juegos ya os marca las pausas.',
}

export const WESTMEAD = {
  intro: 'Herramientas del Programa Westmead (habla a compás). Solo con la supervisión de vuestra logopeda.',
  escalones: ['Imitar frases cortas', 'Responder a dibujos con frases cortas', 'Charlar'],
  practicas: 'Prácticas de hoy. La logopeda os dirá cuántas (al principio, de 4 a 6) y las irá reduciendo.',
  avisos: 'Avisos fuera de la práctica: como mucho uno por hora, solo en un momento cómodo y nunca justo después de un atasco.',
  avisoEspera: 'Ya habéis anotado un aviso hace menos de una hora.',
}

export const PARA_LOGOPEDA = {
  titulo: 'Nota para la logopeda',
  parrafos: [
    'Esta familia usa «El Valle de las Palabras», una web app de juego compartido entre adulto y niña, hecha a medida para ella. No existe ningún estudio sobre la app. No reconoce el habla, no graba nada y los datos no salen del iPad.',
    'Por defecto (enfoque base) solo usa estrategias indirectas: guion con pausas para el adulto, turnos, comentarios en lugar de preguntas, Tiempo Especial, registro diario de severidad (escala 0–10) y lecciones para la familia.',
    'Las herramientas directas están bloqueadas y solo se activan si usted lo indica: Lidcombe (banco de frases de feedback, contadores, criterios de Fase 2 como dato), indirecto (objetivos en texto libre, Tiempo Especial de 5 o 15 min y tarjetas de tortuga/autobús/avión que usted redacta) y Westmead (contador de prácticas y avisos con tope de uno por hora). Dentro de cualquiera de ellos se pueden encender por separado, y a la vez si usted lo indica, el juego de la marioneta que se atasca a propósito y el juego de habla a compás con tres escalones.',
    'Le agradeceríamos que revisara: las anclas intermedias (2–9) de la escala de severidad, las frases de feedback y el vocabulario, el nivel de la escalera de frases (N0–N5) que conviene ahora y si el «hablar con ritmo, despacito» que recomendó se refiere a un habla adulta pausada o a otra técnica.',
    'La familia puede generarle un informe con el gráfico de severidad, la constancia y sus preguntas desde la pestaña «Informe».',
  ],
}

/**
 * Dieciséis lecciones para la familia (§10.5). Basadas solo en §4 del documento maestro y sus fuentes.
 * Tono cercano, sin jerga y sin culpa. Cada una con un ejemplo y un «prueba hoy».
 * Revisables por la logopeda.
 */
export interface Leccion { id: string; titulo: string; texto: string[]; ejemplo: string; pruebaHoy: string }

export const LECCIONES: Leccion[] = [
  {
    id: 'que-es', titulo: 'Qué es la tartamudez y qué no',
    texto: [
      'La tartamudez infantil tiene que ver con cómo se desarrolla el cerebro y con la herencia. Es frecuente que aparezca entre los 2 y los 5 años, justo cuando el lenguaje crece muy deprisa.',
      'No es culpa de nadie. No la causa una forma de educar, ni un susto, ni algo que hayáis hecho o dejado de hacer. Tampoco se contagia ni se aprende por imitación: oír a un adulto que tartamudea no hace que un niño tartamudee.',
      'Lo que sí está en vuestra mano es cómo os comunicáis con ella en el día a día. Ahí es donde esta app intenta ayudaros, con ratos cortos de juego y pautas sencillas.',
      'En la app no encontraréis palabras como «problema» o «defecto». Diremos que tartamudea, que se le atasca una palabra o que habla a saltitos, igual que diríamos que le cuesta abrocharse un botón: algo que forma parte de este momento.',
    ],
    ejemplo: 'Si alguien os dice «eso es porque la presionáis», podéis responder con calma: «Es algo del desarrollo y tiene un componente hereditario. Nosotros la ayudamos escuchándola sin prisa».',
    pruebaHoy: 'Dite a ti mismo, en voz alta si hace falta: no es culpa de nadie. Y fíjate hoy en lo que te cuenta, no en cómo lo cuenta.',
  },
  {
    id: 'que-esperar', titulo: 'Qué cabe esperar',
    texto: [
      'Muchos niños que empiezan a tartamudear de pequeños dejan de hacerlo con el tiempo. Pero suele tardar: la mayoría de las recuperaciones llegan entre uno y tres años después del inicio, y algunas más tarde.',
      'Por eso, seguir tartamudeando unos meses después de empezar es lo habitual y no significa que algo vaya mal.',
      'La tartamudez sube y baja. Hay días y semanas mejores y peores, a menudo sin una razón clara. Por eso en la app el gráfico muestra la media de varios días y la lectura habla de las últimas cuatro semanas: mirar un solo día confunde.',
      'Las guías clínicas también explican cuándo no conviene esperar: si veis esfuerzo o tensión al hablar, si lo pasa mal, si lleva más de 6 a 12 meses sin ir claramente a menos, o si alguien de la familia tartamudea desde niño. En esos casos, lo recomendable es pedir ya una valoración con una logopeda especializada en tartamudez infantil.',
    ],
    ejemplo: 'Una semana con vacaciones, un catarro o mucha emoción puede subir el registro. Si la semana siguiente vuelve a bajar, la tendencia sigue siendo la misma.',
    pruebaHoy: 'Anota el registro de hoy y no mires el gráfico hasta el domingo.',
  },
  {
    id: 'lo-que-ayuda', titulo: 'Lo que más ayuda hoy',
    texto: [
      'Las guías para familias coinciden en tres cosas que podéis hacer desde ya: escuchar lo que dice, darle tiempo y estar tranquilos vosotros.',
      'Escuchar de verdad es mirarla con naturalidad, también cuando se atasca, y responder a lo que te ha contado. Darle tiempo es no terminarle las palabras ni meterle prisa. Estar tranquilos es no mostrar preocupación ni impaciencia, aunque por dentro la sintáis.',
      'No hace falta hacerlo perfecto. Lo que cuenta es lo que pasa la mayor parte del tiempo.',
      'Estas pautas son seguras para cualquier familia y forman la base de la app. No sustituyen a la logopeda, pero sí crean un ambiente en el que hablar resulta más fácil y agradable. Y quitan presión a todos: no tenéis que hacer nada especial con su habla, solo acompañarla.',
    ],
    ejemplo: 'Si se queda atascada en «el… el… el perro», espera mirándola con cariño y, cuando termine, responde a lo que ha dicho: «¡Sí, el perro está durmiendo!».',
    pruebaHoy: 'En la cena, cuando te cuente algo, espera a que termine del todo antes de contestar.',
  },
  {
    id: 'despacio-tu', titulo: 'Hablar con calma y con pausas: tú, no ella',
    texto: [
      'Casi todos los programas piden a los adultos hablar sin prisa y dejar pausas, y esperar un par de segundos antes de contestar. Tu ejemplo sirve más que pedirle a ella que vaya despacio.',
      'Los estudios que han medido solo esto dan resultados mixtos: unos no encuentran efecto y uno reciente sí. Se mantiene porque no tiene ningún riesgo y hace la conversación más relajada. La app no os promete nada con ello.',
      'No se trata de hablar como un robot. Es hablar con frases cortas, con entonación normal y con respiros entre frase y frase. El marcador de ritmo de la franja os ayuda a practicarlo mientras leéis.',
      'Lo mismo vale para la espera: cuando ella termina, deja uno o dos segundos antes de contestar. En la app, cuando tocas la franja después de su turno, durante dos segundos no aparece nada nuevo, solo cae una hoja. Es una forma de acostumbrarse a esa pausa sin tener que contarla.',
    ],
    ejemplo: 'En vez de «Venga-que-nos-vamos-ponte-los-zapatos», prueba: «Nos vamos. · ¿Me ayudas · con los zapatos?».',
    pruebaHoy: 'Cuando ella termine de hablar, cuenta un «uno, dos» por dentro antes de responder.',
  },
  {
    id: 'comentar', titulo: 'Comentar en vez de preguntar',
    texto: [
      'Las preguntas seguidas son una exigencia: piden una respuesta ya, y a veces larga. Comentar lo que ella hace o dice, y esperar, deja la puerta abierta para que hable si quiere.',
      'Cuando preguntes, que sea una pregunta cada vez y que no pida respuestas largas. Las preguntas de elección entre dos cosas que se ven son las más fáciles: «¿La pera o el pan?».',
      'Si dice algo con un error de lenguaje, no lo corrijas: repite la idea bien dicha con naturalidad, como parte de la conversación.',
      'Cuanto más corta y sencilla es la frase que se le pide, más fácil le resulta. Por eso los juegos tienen una escalera de niveles: de no decir nada a charlar libremente. El nivel solo marca lo que se invita a decir; nunca limita lo que ella quiera contar. Si un día le cuesta, se baja sin dudar.',
    ],
    ejemplo: '«He ponido la muñeca» → «Vale, has puesto la muñeca en la cama». Sin pedirle que lo diga otra vez.',
    pruebaHoy: 'Durante un juego, haz tres comentarios por cada pregunta.',
  },
  {
    id: 'turnos', titulo: 'Turnos en casa',
    texto: [
      'En casa, hablar a la vez, interrumpir o pisarse los turnos es muy normal. Para una niña que tartamudea, saber que tendrá su turno quita presión.',
      'Las guías proponen una norma sencilla para todos: nadie interrumpe. Vale para los mayores entre sí y con ella, y también para ella con los demás.',
      'Algunos juegos de la app usan un objeto que pasa de mano en mano para marcar de quién es el turno. Podéis usar lo mismo en la mesa: una cuchara de madera, una piedra bonita.',
      'Esperar el turno no significa callarla. Si habla sin el objeto, no pasa nada: el objetivo es que nadie la interrumpa a ella, no ponerle una norma más. Con el tiempo, también aprende a esperar el turno de los demás, y eso hace que las conversaciones en casa sean más tranquilas para todos.',
    ],
    ejemplo: 'En la cena: «Ahora habla papá · luego te toca a ti». Y cumplirlo.',
    pruebaHoy: 'Elegid juntos un «objeto de turno» para la mesa.',
  },
  {
    id: 'elogiar', titulo: 'Elogiar describiendo',
    texto: [
      'El elogio que más ayuda es concreto: describe lo que ha hecho y nombra la cualidad. «Qué bien» dice poco; «Has esperado tu turno con mucha paciencia» le dice exactamente qué valoras.',
      'Elogiad también cosas que no tienen que ver con hablar: cómo construye, cómo ayuda, cómo se fija en los detalles. Así crece su confianza en todo lo que es, no solo en cómo habla.',
      'En el enfoque base, la app nunca premia que hable con fluidez. Los elogios sobre el habla pertenecen a programas que dirige una logopeda.',
      'Un truco: cuando elogies durante un juego, toca el corazón de la franja. El personaje hará una pequeña celebración suave para acompañar tus palabras. La alegría de la pantalla va detrás de tu voz, nunca en su lugar. Lo que de verdad le llega es que tú te has fijado en lo que ha hecho.',
    ],
    ejemplo: '«Has puesto la piedra grande para que el puente aguante. Qué bien lo has pensado.»',
    pruebaHoy: 'Haz hoy tres elogios descriptivos que no tengan nada que ver con hablar.',
  },
  {
    id: 'tiempo-especial', titulo: 'El Tiempo Especial',
    texto: [
      'Es un rato corto de atención exclusiva: un adulto y ella, sin tele, tablets ni móviles. Cinco minutos ya ayudan. Lo usan varios programas y lo recomiendan las guías para familias.',
      'Ella elige el juguete o el juego. No vale un libro, la tele, la tablet ni un juego muy movido. El adulto sigue su juego, comenta, espera y atiende a lo que dice, no a cómo lo dice.',
      'Cada adulto hace el suyo, varias veces por semana, y practica un único objetivo, por ejemplo «esperar dos segundos antes de contestar». Después lo anota en la app en veinte segundos.',
      'Antes de empezar, la app os recuerda vuestro objetivo de la semana. Durante el rato, la pantalla se oscurece y muestra un reloj de arena lento, sin números, para que nadie esté pendiente del tiempo. Al final suena una campanita suave y el rato se termina, aunque estéis a gusto: así se mantiene corto y fácil de repetir.',
    ],
    ejemplo: 'Ella elige los bloques. Tú: «Has puesto · uno rojo · encima del azul». Y esperas.',
    pruebaHoy: 'Haz un Tiempo Especial de 5 minutos con el botón de la portada.',
  },
  {
    id: 'cuando-se-atasca', titulo: 'Cuando se atasca: qué hacer y qué no',
    texto: [
      'Qué hacer: mantener la mirada con naturalidad, esperar sin prisa y responder a lo que ha dicho. Si se frustra, reconocerlo con sencillez: «Hablar a veces cuesta. No pasa nada, tengo tiempo».',
      'Qué no hacer: decirle «respira», «más despacio», «tranquila» o «empieza de nuevo». Aunque se diga con cariño, convierte su habla en un problema y le da una tarea más.',
      'Tampoco terminarle la palabra ni adivinar lo que quiere decir. Y evitad que su habla sea el tema central de casa.',
      'Si te sale sin querer algo de lo que no ayuda, no pasa nada: a todos nos ocurre. Lo que cuenta es lo que pasa la mayor parte del tiempo. En la siguiente conversación, vuelve a esperar con calma y a responder a lo que te ha contado.',
    ],
    ejemplo: 'Se atasca al pedir agua. Esperas mirándola. Cuando lo dice, se la das: «Aquí tienes el agua».',
    pruebaHoy: 'Fíjate si alguna vez terminas sus palabras. Si pasa, la próxima vez espera.',
  },
  {
    id: 'hablar-sin-miedo', titulo: 'Hablar de la tartamudez sin miedo',
    texto: [
      'Hacer como si no pasara nada puede transmitir que es algo de lo que no se habla. Las guías recomiendan hablar de ello con naturalidad, en pocas palabras y sin dramatismo.',
      'Usad palabras sencillas y tranquilas: «a veces las palabras se atascan», «hoy hablas a saltitos». Evitad palabras como «problema», «defecto» o «hablar mal».',
      'El cuento de Roco del bosque está pensado para eso: el oso más fuerte del valle también se atasca a veces, espera, sonríe y sigue.',
      'Ese cuento se ofrece como mucho una vez por semana y nunca justo después de un mal momento. Lo leéis narrado, sin imitar el atasco. Al final hay una frase opcional: «Yo siempre te espero». Si a ella le apetece hablar del tema, escuchadla; si no, seguid jugando.',
    ],
    ejemplo: 'Si ella dice «no me sale», puedes responder: «A veces las palabras van a saltitos. No pasa nada. Yo te espero».',
    pruebaHoy: 'Si hoy sale el tema, responde con una frase corta y sigue con lo que estabais haciendo.',
  },
  {
    id: 'emociones', titulo: 'Emociones, cansancio, rutinas y ritmo de vida',
    texto: [
      'Muchas familias notan más tartamudeo cuando hay cansancio, mucha emoción, cambios de rutina o prisas. La app os deja marcar estas cosas en el registro para ver, con el tiempo, si suelen coincidir.',
      'Ayudan las rutinas previsibles, las transiciones sin prisa y algunos ratos «vacíos» sin planes. Poner palabras a lo que siente y volver a la rutina también ayuda.',
      'Las normas de casa son las mismas de siempre. No hace falta ser más permisivos: los límites normales dan seguridad.',
      'El sueño también cuenta: un día con poco descanso suele ser un día más difícil. En esos días, la app propone bajar la exigencia: menos habla, más juego y más canción. Podéis marcarlo antes de jugar con «Hoy le cuesta más». Mañana será otro día.',
    ],
    ejemplo: '«Estás enfadada porque se ha acabado el parque. Ahora toca bañarse.»',
    pruebaHoy: 'Deja diez minutos libres antes de una salida para no ir con prisas, y fíjate en cómo va la conversación por el camino.',
  },
  {
    id: 'si-tu-tartamudeas', titulo: 'Si tú también tartamudeas',
    texto: [
      'Tu forma de hablar no le hace daño. La tartamudez no se aprende por imitación.',
      'Verte tranquilo con tus propios atascos es un modelo valioso: le enseña que se puede tartamudear y seguir hablando, contando cosas y disfrutando.',
      'Puedes leer los cuentos, cantar y elogiar igual que cualquiera. El marcador de ritmo de la app no mide nada y vale exactamente igual si te atascas al leer.',
      'La app trata tu tartamudez con la misma naturalidad que la de ella y nunca da por hecho que el adulto habla con fluidez. Si te apetece, puedes hablar de ello con tu hija con la misma sencillez que le pedimos a toda la familia: sin dramatismo y en pocas palabras. Tu calma es lo que ella aprende.',
    ],
    ejemplo: 'Si te atascas leyendo el cuento, sigue con calma. Si ella lo comenta: «Sí, a veces a papá las palabras le van a saltitos. Y no pasa nada».',
    pruebaHoy: 'Lee hoy un cuento de Calma sin preocuparte por cómo te sale.',
  },
  {
    id: 'otros-cuidadores', titulo: 'Abuelos, guardería y otros cuidadores',
    texto: [
      'Ayuda mucho que las personas que la cuidan hagan lo mismo que vosotros: escuchar sin prisa, no terminarle las palabras y no decirle «respira» ni «despacio».',
      'En la app tenéis una hoja de una página con cinco cosas que ayudan y cinco que no. Podéis compartirla o imprimirla.',
      'No hace falta dar explicaciones largas. Basta con decir que está pasando por una etapa en la que a veces se atasca y que lo que más la ayuda es tener tiempo.',
      'Si hay logopeda, ella puede daros indicaciones más concretas para la guardería. Mientras tanto, la hoja recoge las pautas universales que son seguras para cualquier niña. Lo importante es que todos vayan en la misma dirección y que nadie convierta su habla en el tema central.',
    ],
    ejemplo: '«Está en una etapa en la que a veces se atasca. Lo que mejor le va es que la esperemos y no le terminemos las palabras.»',
    pruebaHoy: 'Comparte la hoja con alguien que la cuide.',
  },
  {
    id: 'buscar-logopeda', titulo: 'Cuándo y cómo buscar logopeda',
    texto: [
      'Existen varios programas para niños de 2 a 6 años: Lidcombe, RESTART-DCM, Palin PCI, Westmead y Mini-KIDS. En todos, son los padres quienes lo aplican en casa, en ratos cortos y frecuentes, con supervisión de una logopeda.',
      'En la sanidad pública podéis pedir a pediatría una derivación a Atención Temprana o a logopedia. Conviene buscar una logopeda con experiencia en tartamudez infantil.',
      'Preguntas útiles: qué programa usa y por qué, cada cuánto hay consulta, qué tendréis que hacer en casa y cómo medirá si va funcionando.',
      'Cuando tengáis logopeda, la app puede preparar un informe con el registro diario, la constancia, los patrones y vuestras notas. Y si ella lo indica, se pueden activar herramientas de su programa. Esas herramientas están bloqueadas por defecto porque requieren formación y supervisión profesional.',
    ],
    ejemplo: 'En la consulta de pediatría: «Tartamudea desde hace unos meses y en la familia hay antecedentes. Queremos una valoración».',
    pruebaHoy: 'Apunta en «Notas» las preguntas que queréis hacerle a la logopeda.',
  },
  {
    id: 'pantallas', titulo: 'Pantallas: por qué esta app se usa poco y siempre juntos',
    texto: [
      'La OMS recomienda que entre los 2 y los 4 años no se pase de una hora diaria de pantalla sedentaria, y mejor menos. El tiempo de esta app cuenta dentro de esa hora.',
      'Lo que de verdad ayuda pasa en la conversación entre vosotros, no en la pantalla. Por eso aquí siempre se juega en pareja, las sesiones son cortas y acaban con calma.',
      'El Tiempo Especial se hace sin tablet, y cada sesión propone una misión para fuera de la pantalla.',
      'Además, la luz del valle avanza durante la sesión: amanece al empezar, atardece cuando se acerca el final y se hace de noche en el Rincón Tranquilo. Es el único reloj que ve ella, y ayuda a que el final llegue sin sorpresas. Nunca se corta un juego a medias.',
    ],
    ejemplo: 'Si un día ya ha habido mucha pantalla, mejor un Tiempo Especial con sus juguetes que una sesión en el valle.',
    pruebaHoy: 'Haced juntos la misión que os proponga Chispa al terminar.',
  },
  {
    id: 'senales', titulo: 'Señales para consultar pronto',
    texto: [
      'Conviene pedir una valoración sin esperar si veis alguna de estas señales: hace fuerza o se tensa al hablar; se queda bloqueada sin que salga el sonido; evita hablar o cambia palabras; se frustra o se enfada con su habla; va a más; o lleva más de 6 a 12 meses sin ir claramente a menos.',
      'También si en la familia alguien tartamudea desde niño.',
      'La revisión semanal «cómo lo vive ella» os ayuda a fijaros en las tres primeras. Si alguna respuesta es sí, la app os sugiere comentarlo con la logopeda.',
      'Nada de esto es motivo de alarma: es información para la consulta. Anotarlo con calma y llevarlo a la logopeda es justo lo que tenéis que hacer. Y mientras tanto, seguid con lo que más ayuda: escucharla, darle tiempo y disfrutar de los ratos juntos.',
    ],
    ejemplo: 'Si notas que dice «no quiero hablar» o señala en vez de pedir algo que antes pedía, anótalo y coméntalo.',
    pruebaHoy: 'Haz la revisión semanal de esta semana en «Evolución».',
  },
]

/** Hoja para abuelos y guardería: cinco cosas que ayudan y cinco que no. */
export const HOJA_CUIDADORES = {
  titulo: 'Cómo ayudarla cuando habla',
  intro: 'Está en una etapa en la que a veces las palabras se le atascan. Es algo frecuente a su edad y no es culpa de nadie. Lo que más la ayuda es tener tiempo.',
  ayuda: [
    'Escucharla mirándola con naturalidad, también cuando se atasca.',
    'Esperar a que termine y responder a lo que ha dicho.',
    'Hablarle sin prisa, con frases cortas y pausas.',
    'Comentar lo que hace más que hacerle preguntas seguidas.',
    'Elogiar cosas concretas que hace, no solo cómo habla.',
  ],
  noAyuda: [
    'Decirle «respira», «más despacio», «tranquila» o «empieza de nuevo».',
    'Terminarle las palabras o adivinar lo que quiere decir.',
    'Pedirle que repita o que lo diga bien.',
    'Meterle prisa o interrumpirla.',
    'Mostrar preocupación o hablar de su habla delante de ella.',
  ],
}

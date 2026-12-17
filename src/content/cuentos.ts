/**
 * Cuentos de Calma: 4–6 escenas, pausas marcadas, huecos al final y elecciones entre dos caminos.
 * Finales en calma. Originales.
 */
export type Escena =
  | { tipo: 'texto'; texto: string; dibujo: string }
  | { tipo: 'hueco'; texto: string; respuesta: string; dibujo: string }
  | { tipo: 'eleccion'; texto: string; opciones: [{ etiqueta: string; dibujo: string; sigue: string }, { etiqueta: string; dibujo: string; sigue: string }] }

export interface Cuento { id: string; titulo: string; escenas: Escena[] }

export const CUENTOS: Cuento[] = [
  {
    id: 'gato-sombrero', titulo: 'El gato del sombrero',
    escenas: [
      { tipo: 'texto', dibujo: 'gato', texto: 'Había una vez · un gato pequeño · que vivía junto al estanque.' },
      { tipo: 'texto', dibujo: 'sombrero', texto: 'Un día · el viento le trajo · un sombrero amarillo.' },
      { tipo: 'hueco', dibujo: 'gato', texto: 'El gato se lo puso · y dijo…', respuesta: 'miau' },
      { tipo: 'eleccion', texto: '¿Adónde fue el gato · al bosque · o a las nubes?', opciones: [
        { etiqueta: 'al bosque', dibujo: 'arbol', sigue: 'En el bosque · Roco le dijo · qué sombrero tan bonito.' },
        { etiqueta: 'a las nubes', dibujo: 'nube', sigue: 'En las nubes · Chispa le dio · una estrella para el sombrero.' },
      ] },
      { tipo: 'texto', dibujo: 'luna', texto: 'Por la noche · el gato dejó el sombrero · junto a su cama. Y se durmió · muy contento.' },
    ],
  },
  {
    id: 'perrito-hueso', titulo: 'El perrito que buscaba su pelota',
    escenas: [
      { tipo: 'texto', dibujo: 'perro', texto: 'Un perrito blanco · buscaba su pelota.' },
      { tipo: 'texto', dibujo: 'castillo', texto: 'Miró en el castillo · y no estaba.' },
      { tipo: 'eleccion', texto: '¿Miramos debajo de la mesa · o detrás del árbol?', opciones: [
        { etiqueta: 'la mesa', dibujo: 'mesa', sigue: 'Debajo de la mesa · había una galleta. ¡Qué rica!' },
        { etiqueta: 'el árbol', dibujo: 'arbol', sigue: 'Detrás del árbol · había una mariposa. ¡Qué bonita!' },
      ] },
      { tipo: 'hueco', dibujo: 'pelota', texto: 'Y al final · la encontró en su cama. Era su…', respuesta: 'pelota' },
      { tipo: 'texto', dibujo: 'perro', texto: 'El perrito se tumbó · con su pelota · y se quedó dormido.' },
    ],
  },
  {
    id: 'roco-miel', titulo: 'Roco y la miel',
    escenas: [
      { tipo: 'texto', dibujo: 'oso', texto: 'Roco tenía mucha hambre. Le apetecía · algo dulce.' },
      { tipo: 'hueco', dibujo: 'abeja', texto: 'Por allí pasó · una abeja que hacía…', respuesta: 'bzzz' },
      { tipo: 'texto', dibujo: 'miel', texto: 'La abeja le enseñó · un tarro de miel.' },
      { tipo: 'eleccion', texto: '¿Con quién compartió la miel · con Lía · o con Calma?', opciones: [
        { etiqueta: 'con Lía', dibujo: 'princesa', sigue: 'Lía trajo pan · y merendaron juntos en el castillo.' },
        { etiqueta: 'con Calma', dibujo: 'tortuga', sigue: 'Calma trajo té · y merendaron junto al agua.' },
      ] },
      { tipo: 'texto', dibujo: 'luna', texto: 'Con la tripa llena · Roco bostezó · y se fue a dormir.' },
    ],
  },
  {
    id: 'chispa-carta', titulo: 'La carta perdida',
    escenas: [
      { tipo: 'texto', dibujo: 'dragon', texto: 'Chispa volaba · con una carta rosa.' },
      { tipo: 'texto', dibujo: 'nube', texto: 'Hizo un rizo · y la carta · se le cayó.' },
      { tipo: 'eleccion', texto: '¿Quién encontró la carta · el gato · o el perro?', opciones: [
        { etiqueta: 'el gato', dibujo: 'gato', sigue: 'El gato la encontró · entre las flores.' },
        { etiqueta: 'el perro', dibujo: 'perro', sigue: 'El perro la encontró · junto al puente.' },
      ] },
      { tipo: 'hueco', dibujo: 'carta', texto: 'La carta decía: · Te quiero mucho. · Era para…', respuesta: 'ti' },
      { tipo: 'texto', dibujo: 'estrella', texto: 'Chispa sonrió · y dejó una estrella · en el cielo.' },
    ],
  },
  {
    id: 'lia-paraguas', titulo: 'El paraguas de Lía',
    escenas: [
      { tipo: 'texto', dibujo: 'princesa', texto: 'Lía salió al jardín · a ver sus flores.' },
      { tipo: 'texto', dibujo: 'lluvia', texto: 'De pronto · empezó a llover. · Plic · plic · plic.' },
      { tipo: 'hueco', dibujo: 'paraguas', texto: 'Lía abrió · su…', respuesta: 'paraguas' },
      { tipo: 'eleccion', texto: '¿Quién se metió debajo · un caracol · o una rana?', opciones: [
        { etiqueta: 'un caracol', dibujo: 'caracol', sigue: 'El caracol · sacó los cuernos · y dio las gracias.' },
        { etiqueta: 'una rana', dibujo: 'rana', sigue: 'La rana · dio un salto · y dijo croac.' },
      ] },
      { tipo: 'texto', dibujo: 'arcoiris', texto: 'Cuando paró la lluvia · salió el arcoíris. · Y las flores · estaban muy contentas.' },
    ],
  },
  {
    id: 'calma-siesta', titulo: 'La siesta de Calma',
    escenas: [
      { tipo: 'texto', dibujo: 'tortuga', texto: 'Calma tenía sueño. · Buscaba un sitio · para su siesta.' },
      { tipo: 'eleccion', texto: '¿Dónde se tumbó · debajo del árbol · o sobre una piedra?', opciones: [
        { etiqueta: 'el árbol', dibujo: 'arbol', sigue: 'Debajo del árbol · había sombra · y una hoja de almohada.' },
        { etiqueta: 'la piedra', dibujo: 'piedra', sigue: 'La piedra estaba calentita · por el sol.' },
      ] },
      { tipo: 'texto', dibujo: 'mariposa', texto: 'Una mariposa · se posó en su caparazón.' },
      { tipo: 'hueco', dibujo: 'pajaro', texto: 'Y un pájaro · le cantó bajito: · pío…', respuesta: 'pío' },
      { tipo: 'texto', dibujo: 'luna', texto: 'Calma cerró los ojos · y soñó · con nenúfares.' },
    ],
  },
  {
    id: 'pollito-mama', titulo: 'El pollito y su mamá',
    escenas: [
      { tipo: 'texto', dibujo: 'pollito', texto: 'Un pollito amarillo · salió a pasear.' },
      { tipo: 'texto', dibujo: 'vaca', texto: 'Vio a la vaca · y le dijo hola. · La vaca dijo mu.' },
      { tipo: 'hueco', dibujo: 'oveja', texto: 'Vio a la oveja · y la oveja dijo…', respuesta: 'bee' },
      { tipo: 'eleccion', texto: '¿Por dónde volvió a casa · por el puente · o por las flores?', opciones: [
        { etiqueta: 'el puente', dibujo: 'puente', sigue: 'Cruzó el puente · pasito a pasito.' },
        { etiqueta: 'las flores', dibujo: 'flor', sigue: 'Pasó entre las flores · y olían muy bien.' },
      ] },
      { tipo: 'texto', dibujo: 'gallina', texto: 'Su mamá le esperaba. · Le dio un abrazo · con las alas.' },
    ],
  },
  {
    id: 'globo-rojo', titulo: 'El globo que quería volar',
    escenas: [
      { tipo: 'texto', dibujo: 'globo', texto: 'Había un globo · atado a una silla.' },
      { tipo: 'texto', dibujo: 'nube', texto: 'El globo miraba las nubes · y quería subir.' },
      { tipo: 'eleccion', texto: '¿Quién le ayudó · Chispa · o un pájaro?', opciones: [
        { etiqueta: 'Chispa', dibujo: 'dragon', sigue: 'Chispa cogió el hilo · y lo llevó de paseo · por el cielo.' },
        { etiqueta: 'un pájaro', dibujo: 'pajaro', sigue: 'El pájaro cogió el hilo · y volaron juntos.' },
      ] },
      { tipo: 'hueco', dibujo: 'estrella', texto: 'Subieron tan alto · que tocaron una…', respuesta: 'estrella' },
      { tipo: 'texto', dibujo: 'casa', texto: 'Luego bajaron a casa. · El globo estaba feliz · y se quedó dormido.' },
    ],
  },
  {
    id: 'tren-montana', titulo: 'El tren de la montaña',
    escenas: [
      { tipo: 'texto', dibujo: 'tren', texto: 'Un tren pequeño · subía la montaña. · Chucu · chucu.' },
      { tipo: 'hueco', dibujo: 'vaca', texto: 'Por la ventana · se veía una…', respuesta: 'vaca' },
      { tipo: 'texto', dibujo: 'montana', texto: 'El tren subía · y subía. · Arriba había nieve.' },
      { tipo: 'eleccion', texto: '¿Qué hicieron arriba · un muñeco de nieve · o tirarse en trineo?', opciones: [
        { etiqueta: 'un muñeco', dibujo: 'muneco-de-nieve', sigue: 'Hicieron un muñeco · con una zanahoria · de nariz.' },
        { etiqueta: 'el trineo', dibujo: 'trineo', sigue: 'Bajaron en trineo · riéndose mucho.' },
      ] },
      { tipo: 'texto', dibujo: 'luna', texto: 'Al final del día · el tren volvió a casa · con todos dormidos.' },
    ],
  },
  {
    id: 'ardilla-nuez', titulo: 'La ardilla comparte',
    escenas: [
      { tipo: 'texto', dibujo: 'ardilla', texto: 'Una ardilla · encontró una nuez enorme.' },
      { tipo: 'texto', dibujo: 'arbol', texto: 'La subió a su árbol · con mucho esfuerzo.' },
      { tipo: 'eleccion', texto: '¿Con quién la compartió · con el búho · o con el zorro?', opciones: [
        { etiqueta: 'el búho', dibujo: 'buho', sigue: 'El búho abrió un ojo · y dijo: · qué rica.' },
        { etiqueta: 'el zorro', dibujo: 'zorro', sigue: 'El zorro movió la cola · y dijo: · qué rica.' },
      ] },
      { tipo: 'hueco', dibujo: 'ardilla', texto: 'Comieron juntos · y la nuez sabía más…', respuesta: 'rica' },
      { tipo: 'texto', dibujo: 'estrella', texto: 'Luego miraron las estrellas · hasta que les entró sueño.' },
    ],
  },
  {
    id: 'barco-ola', titulo: 'El barquito y la ola',
    escenas: [
      { tipo: 'texto', dibujo: 'barco', texto: 'Un barquito de papel · navegaba por el mar.' },
      { tipo: 'texto', dibujo: 'ola', texto: 'Vino una ola · y lo meció. · Arriba · y abajo.' },
      { tipo: 'hueco', dibujo: 'delfin', texto: 'Del agua saltó · un…', respuesta: 'delfín' },
      { tipo: 'eleccion', texto: '¿Adónde lo llevó el delfín · a la playa · o al puente?', opciones: [
        { etiqueta: 'la playa', dibujo: 'playa', sigue: 'En la playa · un cangrejo · le hizo un castillo.' },
        { etiqueta: 'el puente', dibujo: 'puente', sigue: 'Debajo del puente · los patos · le saludaron.' },
      ] },
      { tipo: 'texto', dibujo: 'sol', texto: 'El barquito se secó al sol · y descansó · muy a gusto.' },
    ],
  },
  {
    id: 'osito-cama', titulo: 'El osito que no encontraba su cama',
    escenas: [
      { tipo: 'texto', dibujo: 'osito', texto: 'Era de noche · y el osito de peluche · buscaba su cama.' },
      { tipo: 'eleccion', texto: '¿Dónde miró primero · en el sofá · o en la cesta?', opciones: [
        { etiqueta: 'el sofá', dibujo: 'sofa', sigue: 'En el sofá · había un cojín blandito. · Pero no era su cama.' },
        { etiqueta: 'la cesta', dibujo: 'cesta', sigue: 'En la cesta · había calcetines. · Pero no era su cama.' },
      ] },
      { tipo: 'texto', dibujo: 'bombilla', texto: 'Entonces vio una luz pequeña · al final del pasillo.' },
      { tipo: 'hueco', dibujo: 'cama', texto: 'Y allí estaba · calentita · su…', respuesta: 'cama' },
      { tipo: 'texto', dibujo: 'luna', texto: 'El osito se tapó · hasta la nariz. · Buenas noches · osito.' },
    ],
  },
]

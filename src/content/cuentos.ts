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
]

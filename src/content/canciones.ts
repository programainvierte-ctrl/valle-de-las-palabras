/** Canciones originales de cuatro versos con gestos. Melodía pentatónica sencilla (índices de PENTATONICA). */
export interface Cancion { id: string; titulo: string; versos: { texto: string; gesto: string }[]; melodia: number[][] }

export const CANCIONES: Cancion[] = [
  {
    id: 'chispa-vuela', titulo: 'Chispa vuela',
    versos: [
      { texto: 'Chispa vuela · por el cielo,', gesto: 'brazos como alas' },
      { texto: 'da una vuelta · y otra más,', gesto: 'giramos' },
      { texto: 'trae estrellas · en su pelo,', gesto: 'manos que brillan' },
      { texto: 'y las deja · donde estás.', gesto: 'tocamos su nariz' },
    ],
    melodia: [[2, 3, 4, 3, 2, 1, 2, 2], [4, 4, 5, 4, 3, 2, 3], [2, 3, 4, 3, 2, 1, 2, 2], [3, 3, 2, 1, 0, 0, 0]],
  },
  {
    id: 'oso-abrazo', titulo: 'El abrazo de oso',
    versos: [
      { texto: 'Roco es grande · Roco es fuerte,', gesto: 'brazos muy grandes' },
      { texto: 'levanta un tronco · con la mano,', gesto: 'levantamos algo pesado' },
      { texto: 'pero si quiere · darte suerte,', gesto: 'abrimos los brazos' },
      { texto: 'te da un abrazo · muy cercano.', gesto: 'abrazo de oso' },
    ],
    melodia: [[0, 0, 2, 2, 3, 3, 2], [3, 3, 4, 4, 3, 2, 1, 0], [0, 0, 2, 2, 3, 3, 2], [3, 2, 1, 2, 0, 0, 0]],
  },
  {
    id: 'gotas', titulo: 'Las gotas del estanque',
    versos: [
      { texto: 'Plic · plic · plic · cae una gota,', gesto: 'dedos que caen' },
      { texto: 'plic · plic · plic · salta la rana,', gesto: 'saltamos con las manos' },
      { texto: 'plic · plic · plic · nada una pata,', gesto: 'nadamos' },
      { texto: 'y Calma sale · por la mañana.', gesto: 'asomamos la cabeza' },
    ],
    melodia: [[4, 4, 4, 3, 2, 3, 4], [4, 4, 4, 3, 2, 1, 2], [4, 4, 4, 3, 2, 3, 4], [2, 2, 1, 1, 0, 0, 0]],
  },
  {
    id: 'flores', titulo: 'Las flores de Lía',
    versos: [
      { texto: 'Lía riega · sus flores,', gesto: 'regamos' },
      { texto: 'rosas · verdes · y amarillas,', gesto: 'contamos con los dedos' },
      { texto: 'crecen · crecen · de colores,', gesto: 'subimos las manos' },
      { texto: 'y le hacen · cosquillas.', gesto: 'cosquillas' },
    ],
    melodia: [[2, 3, 4, 2, 1], [4, 4, 3, 2, 3, 4, 2], [2, 3, 4, 5, 4, 3, 2], [1, 2, 1, 0, 0]],
  },
]

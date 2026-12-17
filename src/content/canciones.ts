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
  {
    id: 'calma-camina', titulo: 'Calma camina',
    versos: [
      { texto: 'Calma camina · paso a paso,', gesto: 'andamos con las manos' },
      { texto: 'lleva su casa · de colores,', gesto: 'manos de tejado' },
      { texto: 'saluda al pato · con un brazo,', gesto: 'saludamos' },
      { texto: 'y huele todas · las flores.', gesto: 'olemos una flor' },
    ],
    melodia: [[0, 1, 2, 2, 1, 0, 1], [2, 2, 3, 3, 2, 1, 2], [0, 1, 2, 2, 1, 0, 1], [2, 1, 0, 1, 0, 0]],
  },
  {
    id: 'lluvia', titulo: 'Llueve en el valle',
    versos: [
      { texto: 'Llueve · llueve · en el tejado,', gesto: 'dedos que caen' },
      { texto: 'abro el paraguas · colorado,', gesto: 'abrimos un paraguas' },
      { texto: 'salto un charco · con mis botas,', gesto: 'saltamos' },
      { texto: 'y cuento · las gotas.', gesto: 'contamos con los dedos' },
    ],
    melodia: [[4, 4, 3, 3, 2, 2, 1], [2, 2, 3, 3, 4, 4, 2], [4, 4, 3, 3, 2, 2, 1], [2, 1, 0, 0, 0]],
  },
  {
    id: 'buenas-noches', titulo: 'Buenas noches, valle',
    versos: [
      { texto: 'Sale la luna · sobre el valle,', gesto: 'manos redondas arriba' },
      { texto: 'bosteza el oso · en su rincón,', gesto: 'bostezamos' },
      { texto: 'la estrella guiña · sin que hable,', gesto: 'guiñamos un ojo' },
      { texto: 'y te doy un beso · de algodón.', gesto: 'beso suave' },
    ],
    melodia: [[2, 2, 1, 0, 1, 2, 1], [2, 3, 2, 1, 0, 1, 0], [2, 2, 1, 0, 1, 2, 1], [1, 1, 0, 1, 0, 0, 0]],
  },
  {
    id: 'tren', titulo: 'El tren del valle',
    versos: [
      { texto: 'Chucu · chucu · viene el tren,', gesto: 'brazos de tren' },
      { texto: 'sube el gato · sube el pato,', gesto: 'subimos un escalón' },
      { texto: 'toca el pito · ¡piii! · qué bien,', gesto: 'tiramos de la cuerda' },
      { texto: 'y paramos · un buen rato.', gesto: 'nos quedamos quietos' },
    ],
    melodia: [[0, 0, 2, 2, 3, 3, 2], [3, 3, 4, 4, 3, 3, 2], [4, 4, 5, 5, 4, 3, 2], [2, 2, 1, 1, 0, 0]],
  },
]

export const POSES = ['neutra', 'contenta', 'sorprendida', 'escuchando', 'orgullosa', 'sonolienta', 'saludando', 'triste', 'enfadada'] as const
export type Pose = (typeof POSES)[number]

export const NOMBRE_POSE: Record<Pose, string> = {
  neutra: 'Neutra',
  contenta: 'Contenta',
  sorprendida: 'Sorprendida',
  escuchando: 'Escuchando',
  orgullosa: 'Orgullosa',
  sonolienta: 'Soñolienta',
  saludando: 'Saludando',
  triste: 'Un poco triste',
  enfadada: 'Un poco enfadada',
}

/** Inclinación del cuerpo por pose (grados). Escuchar = inclinarse hacia delante. */
export const INCLINACION: Record<Pose, number> = {
  neutra: 0,
  contenta: 0,
  sorprendida: -2,
  escuchando: 7,
  orgullosa: -4,
  sonolienta: 4,
  saludando: 0,
  triste: 5,
  enfadada: -1,
}

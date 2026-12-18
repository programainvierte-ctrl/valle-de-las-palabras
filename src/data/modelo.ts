/** Modelo de datos (§13.4). Todo se guarda solo en el iPad. */

export type Lado = 'abajo' | 'arriba' | 'izquierda' | 'derecha'
export type Enfoque = 'base' | 'indirecto' | 'lidcombe' | 'westmead'

export interface Nina {
  nombre: string // nombre o apodo; nunca en el código
  inicio?: string // AAAA-MM (fecha aproximada en que empezó a tartamudear)
  antecedentes?: string
}

export interface Adulto {
  id: string
  nombre: string
  avatar: string // un emoji-pegatina o color
  lado: Lado
  metaSemanal: 3 | 4 | 5
  objetivos: string[] // ids de objetivos activos (máx. 3)
}

export interface EnfoqueActivo {
  tipo: Enfoque
  activadoEl?: string
  logopeda?: string
  parametros?: Record<string, unknown>
}

export interface Tiempos {
  sesionMin: 5 | 10 | 15
  topeDiarioMin: number
  diasSemana: 3 | 4 | 5
}

export interface Ajustes {
  bienvenidaHecha: boolean
  nina: Nina
  adultos: Adulto[]
  enfoque: EnfoqueActivo
  tiempos: Tiempos
  musica: boolean
  efectos: boolean
  /** Los personajes dicen en voz alta las frases «para leer» (voz del iPad). */
  voz: boolean
  marcadorRitmo: boolean
  silabasPorSegundo: number
  tamanoFranja: number
  nombresPersonajes: { lia: string; calma: string; roco: string; chispa: string }
  ultimaCopia?: string // ISO
  juegosDesactivados: string[]
  favoritos: string[]
  /** Herramientas que solo activa la logopeda (apagadas por defecto). */
  interruptores: { saltitos: boolean; estrategiasNina: boolean; feedbackTartamudeo: boolean; compas?: boolean }
  nivel: number
}

export const AJUSTES_INICIALES: Ajustes = {
  bienvenidaHecha: false,
  nina: { nombre: '' },
  adultos: [],
  enfoque: { tipo: 'base' },
  tiempos: { sesionMin: 10, topeDiarioMin: 20, diasSemana: 4 },
  musica: true,
  efectos: true,
  voz: true,
  marcadorRitmo: true,
  silabasPorSegundo: 3,
  tamanoFranja: 20,
  nombresPersonajes: { lia: 'Lía', calma: 'Calma', roco: 'Roco', chispa: 'Chispa' },
  juegosDesactivados: [],
  favoritos: [],
  interruptores: { saltitos: false, estrategiasNina: false, feedbackTartamudeo: false },
  nivel: 1,
}

export const ETIQUETAS_SR = [
  'cansada', 'muy emocionada', 'enferma', 'cambio de rutina', 'día con prisas', 'mucha pantalla',
] as const

export interface Severidad {
  fecha: string // AAAA-MM-DD, clave
  tipico: number // 0–10
  mejor?: number
  peor?: number
  etiquetas: string[]
  conQuien?: string
  nota?: string
  quienValora?: string // id adulto
  srLogopeda?: number
}

export interface Sesion {
  id?: number
  inicio: string
  fin?: string
  adulto?: string
  juegos: string[]
  nivel: number
  diaDificil: boolean
  valoracion?: 'bien' | 'regular' | 'dificil'
}

export interface TiempoEspecial {
  id?: number
  fecha: string
  adulto: string
  duracionMin: number
  juego?: string
  objetivo?: string
  dificultad?: 'facil' | 'regular' | 'dificil'
  nota?: string
  // registro ampliado (enfoque indirecto)
  hora?: string
  materiales?: string
  reaccion?: string
}

export interface Evento {
  id?: number
  fecha: string
  texto: string // inicio de guardería, vacaciones, enfermedad…
}

export interface FraseBonita {
  id?: number
  fecha: string
  texto: string
}

export interface RevisionSemanal {
  semana: string // AAAA-MM-DD del lunes
  fuerza?: boolean
  evita?: boolean
  frustracion?: boolean
  aprendido?: string // «Esta semana he aprendido que…»
}

export interface Recompensas {
  id: 'ella'
  estrellas: number
  pegatinas: string[]
  prendas: string[]
  flores: string[] // fechas de días jugados
  cofre: string[]
  /** Colores que ha elegido en su tesoro. */
  capa?: string
  bufanda?: string
}

export interface ContadorFeedback {
  id?: number
  fecha: string
  contexto: 'sesion' | 'natural'
  tipo: 'elogio' | 'pregunta' | 'reconocer' | 'reconocer-tart' | 'autocorreccion' | 'no-gusto'
  n: number
}

export interface Practica {
  fecha: string
  practicas: number
  avisos: number
}

export interface Foto {
  id?: number
  fecha: string
  blob: Blob
  tipo: 'album' | 'invitado'
}

export interface Leccion {
  id: string
  leidaEl: string
}

import type { ComponentType } from 'react'
import type { Enfoque } from '../data/modelo'

export type Lugar = 'castillo' | 'estanque' | 'bosque' | 'nubes' | 'plaza' | 'rincon'
export type Nivel = 0 | 1 | 2 | 3 | 4 | 5

/** Lo que aparece en la franja del adulto, de una en una. */
export interface Propuesta {
  tipo: 'leer' | 'comentario' | 'eleccion' | 'hueco' | 'elogio' | 'objetivo' | 'nota'
  texto: string
}

export interface ContextoJuego {
  nivel: Nivel
  diaDificil: boolean
  enfoque: Enfoque
  nombres: { lia: string; calma: string; roco: string; chispa: string }
  /** Sustituye lo que propone la franja del adulto. */
  proponer: (p: Propuesta[]) => void
  /** El juego ha terminado: pegatina y vuelta al mapa. */
  terminar: () => void
  /** Ha tocado la casita a medias: vuelta al mapa; solo hay pegatina si ya se ha jugado un rato. */
  salir: () => void
  /** Celebración suave que acompaña al elogio del adulto. */
  celebrar: number
  /** Hay un muñeco invitado hoy (§6.5). */
  invitado: boolean
  /** Ajustes que fija la logopeda (solo en los enfoques «con logopeda»). */
  parametros: Record<string, unknown>
  interruptores: { saltitos: boolean; estrategiasNina: boolean; feedbackTartamudeo: boolean; compas?: boolean }
}

/** Cada juego es un módulo con la misma interfaz (§7.9). */
export interface ModuloJuego {
  id: string
  nombre: string
  lugar: Lugar
  niveles: Nivel[]
  enfoques: Enfoque[] | 'todos'
  /** Requiere además un interruptor que solo activa la logopeda. */
  interruptor?: 'saltitos' | 'compas'
  /** Enfoques en los que el juego forma parte del programa y no necesita el interruptor. */
  sinInterruptorEn?: Enfoque[]
  pegatina: string // id de pegatina
  /** Dibujo para elegir el juego cuando un lugar tiene varios. */
  icono?: string
  Componente: ComponentType<{ ctx: ContextoJuego }>
}

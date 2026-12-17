import type { Ajustes } from '../data/modelo'
import { moduloArmario } from './armario/Armario'
import { moduloCanta } from './canta/Canta'
import { moduloCuentos } from './cuentos/Cuentos'
import { moduloPuente } from './puente/Puente'
import { moduloRincon } from './rincon/Rincon'
import { moduloSaltitos } from './saltitos/Saltitos'
import type { Lugar, ModuloJuego } from './tipos'

/** Añadir un juego = añadir su carpeta y una línea aquí. */
export const JUEGOS: ModuloJuego[] = [moduloArmario, moduloCuentos, moduloPuente, moduloCanta, moduloSaltitos, moduloRincon]

/** Juegos que este enfoque y estos ajustes permiten. Las herramientas con logopeda nunca aparecen en el enfoque base. */
export function juegosDisponibles(a: Pick<Ajustes, 'enfoque' | 'interruptores' | 'juegosDesactivados'>, todos = JUEGOS): ModuloJuego[] {
  return todos.filter((j) => {
    if (a.juegosDesactivados.includes(j.id)) return false
    if (j.enfoques !== 'todos') {
      if (a.enfoque.tipo === 'base' || !j.enfoques.includes(a.enfoque.tipo) || !a.enfoque.activadoEl) return false
    }
    if (j.interruptor && !a.interruptores[j.interruptor]) return false
    return true
  })
}

export function juegosDeLugar(lugar: Lugar, a: Parameters<typeof juegosDisponibles>[0]) {
  return juegosDisponibles(a).filter((j) => j.lugar === lugar)
}

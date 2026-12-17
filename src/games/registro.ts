import { moduloAlbum } from './album/Album'
import { moduloAtasco } from './atasco/Atasco'
import { moduloCaras } from './caras/Caras'
import { moduloCartas } from './cartas/Cartas'
import { moduloMerienda } from './merienda/Merienda'
import { moduloMisiones } from './misiones/Misiones'
import { moduloNenufares } from './nenufares/Nenufares'
import { moduloRitmos } from './ritmos/Ritmos'
import { moduloTeatro } from './teatro/Teatro'
import { moduloTienda } from './tienda/Tienda'
import { moduloVeoVeo } from './veoveo/VeoVeo'
import type { Ajustes } from '../data/modelo'
import { moduloArmario } from './armario/Armario'
import { moduloCanta } from './canta/Canta'
import { moduloCuentos } from './cuentos/Cuentos'
import { moduloPuente } from './puente/Puente'
import { moduloRincon } from './rincon/Rincon'
import { moduloSaltitos } from './saltitos/Saltitos'
import { moduloCompas } from './compas/Compas'
import type { Lugar, ModuloJuego } from './tipos'

/** Añadir un juego = añadir su carpeta y una línea aquí. */
export const JUEGOS: ModuloJuego[] = [
  moduloArmario, moduloMerienda, moduloVeoVeo, // castillo
  moduloCuentos, moduloNenufares, moduloRitmos, // estanque
  moduloCaras, moduloAtasco, moduloPuente, // bosque
  moduloCanta, moduloCartas, // nubes
  moduloTienda, moduloAlbum, moduloTeatro, moduloMisiones, // plaza
  moduloSaltitos, // con logopeda
  moduloCompas, // solo Westmead
  moduloRincon,
]

/** Juegos que este enfoque y estos ajustes permiten. Las herramientas con logopeda nunca aparecen en el enfoque base. */
export function juegosDisponibles(a: Pick<Ajustes, 'enfoque' | 'interruptores' | 'juegosDesactivados'>, todos = JUEGOS): ModuloJuego[] {
  return todos.filter((j) => {
    if (a.juegosDesactivados.includes(j.id)) return false
    if (j.enfoques !== 'todos') {
      if (a.enfoque.tipo === 'base' || !j.enfoques.includes(a.enfoque.tipo) || !a.enfoque.activadoEl) return false
    }
    if (j.interruptor && !a.interruptores[j.interruptor] && !j.sinInterruptorEn?.includes(a.enfoque.tipo)) return false
    return true
  })
}

export function juegosDeLugar(lugar: Lugar, a: Parameters<typeof juegosDisponibles>[0]) {
  return juegosDisponibles(a).filter((j) => j.lugar === lugar)
}

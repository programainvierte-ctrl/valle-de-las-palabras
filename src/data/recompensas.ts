import { db, hoy } from './db'
import type { Recompensas } from './modelo'
import type { Lugar } from '../games/tipos'

/** Colecciones de diez pegatinas por lugar (dibujos de Dibujos.tsx). */
export const COLECCIONES: Record<Lugar, string[]> = {
  castillo: ['princesa', 'castillo', 'flor', 'sombrero', 'carta', 'mesa', 'pan', 'casa', 'sol', 'estrella'],
  estanque: ['tortuga', 'pato', 'agua', 'luna', 'gato', 'nube', 'flor', 'estrella', 'sol', 'pelota'],
  bosque: ['oso', 'arbol', 'miel', 'abeja', 'perro', 'flor', 'sol', 'casa', 'estrella', 'luna'],
  nubes: ['dragon', 'nube', 'estrella', 'sol', 'luna', 'carta', 'flor', 'gato', 'pelota', 'pato'],
  plaza: ['pan', 'mesa', 'pelota', 'perro', 'gato', 'casa', 'flor', 'sol', 'estrella', 'carta'],
  rincon: ['luna', 'estrella', 'nube', 'tortuga', 'oso', 'princesa', 'dragon', 'gato', 'perro', 'flor'],
}

export const RECOMPENSAS_INICIALES: Recompensas = { id: 'ella', estrellas: 0, pegatinas: [], prendas: [], flores: [], cofre: [] }

export async function leerRecompensas(): Promise<Recompensas> {
  return (await db.recompensas.get('ella')) ?? RECOMPENSAS_INICIALES
}

/** Al terminar un juego: una estrella y una pegatina. Nada se pierde nunca. Devuelve la pegatina nueva. */
export async function premiarJuego(lugar: Lugar): Promise<{ pegatina: string; coleccionCompleta: boolean }> {
  const r = await leerRecompensas()
  const delLugar = r.pegatinas.filter((p) => p.startsWith(lugar + ':')).length
  const dibujo = COLECCIONES[lugar][delLugar % 10]
  const pegatina = `${lugar}:${delLugar}:${dibujo}`
  await db.recompensas.put({ ...r, estrellas: r.estrellas + 1, pegatinas: [...r.pegatinas, pegatina] })
  return { pegatina, coleccionCompleta: (delLugar + 1) % 10 === 0 }
}

/** Una flor por cada día jugado (nunca se marchita) y una sorpresa en el cofre al cerrar la sesión. */
export async function cerrarDia(sorpresa: string): Promise<void> {
  const r = await leerRecompensas()
  const f = hoy()
  await db.recompensas.put({ ...r, flores: r.flores.includes(f) ? r.flores : [...r.flores, f], cofre: [...r.cofre, sorpresa] })
}

export const dibujoDePegatina = (p: string) => p.split(':')[2] ?? 'estrella'

import { useLiveQuery } from 'dexie-react-hooks'
import { db, leerAjustes } from './db'
import { AJUSTES_INICIALES, type Ajustes } from './modelo'

/** Ajustes en vivo. `cargando` evita mostrar la bienvenida un instante antes de leer la base. */
export function useAjustes(): { ajustes: Ajustes; cargando: boolean } {
  const a = useLiveQuery(() => leerAjustes(), [])
  return { ajustes: a ?? AJUSTES_INICIALES, cargando: a === undefined }
}

export function useSeveridad() {
  return useLiveQuery(() => db.severidad.orderBy('fecha').toArray(), []) ?? []
}

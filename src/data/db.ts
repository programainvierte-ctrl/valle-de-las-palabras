import Dexie, { type EntityTable } from 'dexie'
import {
  AJUSTES_INICIALES, type Ajustes, type ContadorFeedback, type Evento, type Foto, type FraseBonita, type Leccion,
  type Practica, type Recompensas, type RevisionSemanal, type Sesion, type Severidad, type TiempoEspecial,
} from './modelo'

export const VERSION_DATOS = 1

/** Base de datos local (IndexedDB) con esquema versionado. Las migraciones se añaden con db.version(n+1). */
export class ValleDB extends Dexie {
  ajustes!: EntityTable<{ id: 'app'; valor: Ajustes }, 'id'>
  severidad!: EntityTable<Severidad, 'fecha'>
  sesiones!: EntityTable<Sesion, 'id'>
  tiemposEspeciales!: EntityTable<TiempoEspecial, 'id'>
  eventos!: EntityTable<Evento, 'id'>
  frases!: EntityTable<FraseBonita, 'id'>
  revisiones!: EntityTable<RevisionSemanal, 'semana'>
  recompensas!: EntityTable<Recompensas, 'id'>
  feedback!: EntityTable<ContadorFeedback, 'id'>
  practicas!: EntityTable<Practica, 'fecha'>
  fotos!: EntityTable<Foto, 'id'>
  lecciones!: EntityTable<Leccion, 'id'>

  constructor(nombre = 'valle-de-las-palabras') {
    super(nombre)
    this.version(VERSION_DATOS).stores({
      ajustes: 'id',
      severidad: 'fecha',
      sesiones: '++id, inicio',
      tiemposEspeciales: '++id, fecha, adulto',
      eventos: '++id, fecha',
      frases: '++id, fecha',
      revisiones: 'semana',
      recompensas: 'id',
      feedback: '++id, fecha',
      practicas: 'fecha',
      fotos: '++id, fecha',
      lecciones: 'id',
    })
  }
}

export const db = new ValleDB()

export const TABLAS = [
  'ajustes', 'severidad', 'sesiones', 'tiemposEspeciales', 'eventos', 'frases', 'revisiones',
  'recompensas', 'feedback', 'practicas', 'fotos', 'lecciones',
] as const

export async function leerAjustes(base: ValleDB = db): Promise<Ajustes> {
  const r = await base.ajustes.get('app')
  return { ...AJUSTES_INICIALES, ...(r?.valor ?? {}) }
}

export async function guardarAjustes(cambios: Partial<Ajustes>, base: ValleDB = db): Promise<Ajustes> {
  const nuevo = { ...(await leerAjustes(base)), ...cambios }
  await base.ajustes.put({ id: 'app', valor: nuevo })
  return nuevo
}

/** Fecha local AAAA-MM-DD (no UTC: el día es el del iPad). */
export function hoy(d = new Date()): string {
  const z = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`
}

/** Fotos que enseña el juego «El álbum». `tipo` no es un índice de la tabla: se filtra en memoria. */
export async function fotosDelAlbum(base: ValleDB = db): Promise<Foto[]> {
  return (await base.fotos.toArray()).filter((f) => f.tipo === 'album' || f.tipo === 'invitado')
}

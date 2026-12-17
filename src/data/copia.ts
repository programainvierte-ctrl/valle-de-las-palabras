import { db, TABLAS, VERSION_DATOS, guardarAjustes, type ValleDB } from './db'

/** Copia de seguridad: un único archivo con todos los datos, fotos incluidas. */
export interface Copia {
  app: 'valle-de-las-palabras'
  versionDatos: number
  creada: string
  tablas: Record<string, unknown[]>
}

async function blobADataUrl(b: Blob): Promise<string> {
  const buf = new Uint8Array(await b.arrayBuffer())
  let s = ''
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000))
  return `data:${b.type || 'application/octet-stream'};base64,${btoa(s)}`
}

function dataUrlABlob(u: string): Blob {
  const [cab, datos] = u.split(',')
  const tipo = cab.slice(5, cab.indexOf(';'))
  const bin = atob(datos)
  const arr = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i)
  return new Blob([arr], { type: tipo })
}

export async function exportar(base: ValleDB = db): Promise<Copia> {
  const tablas: Record<string, unknown[]> = {}
  for (const t of TABLAS) {
    const filas = await base.table(t).toArray()
    tablas[t] = await Promise.all(
      filas.map(async (f) => (f && typeof f === 'object' && 'blob' in f && f.blob instanceof Blob ? { ...f, blob: await blobADataUrl(f.blob) } : f)),
    )
  }
  return { app: 'valle-de-las-palabras', versionDatos: VERSION_DATOS, creada: new Date().toISOString(), tablas }
}

export function validarCopia(x: unknown): x is Copia {
  return !!x && typeof x === 'object' && (x as Copia).app === 'valle-de-las-palabras' && typeof (x as Copia).tablas === 'object'
}

/** Sustituye todos los datos por los de la copia. */
export async function importar(copia: Copia, base: ValleDB = db): Promise<void> {
  if (!validarCopia(copia)) throw new Error('Este archivo no es una copia de El Valle de las Palabras.')
  if (copia.versionDatos > VERSION_DATOS) throw new Error('La copia es de una versión más nueva de la app. Actualiza la app primero.')
  await base.transaction('rw', TABLAS.map((t) => base.table(t)), async () => {
    for (const t of TABLAS) {
      await base.table(t).clear()
      const filas = (copia.tablas[t] ?? []).map((f) =>
        f && typeof f === 'object' && 'blob' in f && typeof (f as { blob: unknown }).blob === 'string'
          ? { ...f, blob: dataUrlABlob((f as { blob: string }).blob) } : f)
      if (filas.length) await base.table(t).bulkPut(filas)
    }
  })
}

export async function borrarTodo(base: ValleDB = db): Promise<void> {
  await base.transaction('rw', TABLAS.map((t) => base.table(t)), async () => {
    for (const t of TABLAS) await base.table(t).clear()
  })
  // También lo que se guarda fuera de la base de datos (sesión a medias, avisos), para que no quede nada.
  if (base === db && typeof localStorage !== 'undefined') {
    for (const k of Object.keys(localStorage)) if (k.startsWith('valle-')) localStorage.removeItem(k)
  }
}

/** Guarda o comparte el archivo de copia. Web Share con archivos si se puede; si no, descarga. */
export async function guardarArchivoCopia(): Promise<'compartido' | 'descargado' | 'cancelado'> {
  const copia = await exportar()
  const nombre = `valle-copia-${copia.creada.slice(0, 10)}.json`
  const archivo = new File([JSON.stringify(copia)], nombre, { type: 'application/json' })
  let resultado: 'compartido' | 'descargado' | 'cancelado' = 'descargado'
  if (navigator.canShare?.({ files: [archivo] })) {
    try {
      await navigator.share({ files: [archivo], title: 'Copia de El Valle de las Palabras' })
      resultado = 'compartido'
    } catch (e) {
      if ((e as Error).name === 'AbortError') return 'cancelado'
      descargar(archivo)
    }
  } else descargar(archivo)
  await guardarAjustes({ ultimaCopia: copia.creada })
  return resultado
}

export function descargar(archivo: File | Blob, nombre = (archivo as File).name ?? 'archivo'): void {
  const url = URL.createObjectURL(archivo)
  const a = document.createElement('a')
  a.href = url
  a.download = nombre
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

export function diasDesde(iso?: string, ahora = new Date()): number | null {
  if (!iso) return null
  return Math.floor((ahora.getTime() - new Date(iso).getTime()) / 86400000)
}

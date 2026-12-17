import { descargar } from './copia'

/** Comparte un archivo con la hoja de compartir del sistema; si no se puede, lo descarga. */
export async function compartirArchivo(archivo: File): Promise<void> {
  if (navigator.canShare?.({ files: [archivo] })) {
    try { await navigator.share({ files: [archivo] }); return } catch (e) { if ((e as Error).name === 'AbortError') return }
  }
  descargar(archivo)
}

/** Comparte un texto (correo, mensajes, notas…). Sirve cuando imprimir no funciona en la app instalada. */
export async function compartirTexto(texto: string, nombre: string): Promise<void> {
  if (typeof navigator.share === 'function') {
    try { await navigator.share({ text: texto, title: nombre.replace(/\.txt$/, '') }); return } catch (e) { if ((e as Error).name === 'AbortError') return }
  }
  return compartirArchivo(new File([texto], nombre, { type: 'text/plain' }))
}

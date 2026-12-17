import { descargar } from './copia'

/** Comparte un archivo con la hoja de compartir del sistema; si no se puede, lo descarga. */
export async function compartirArchivo(archivo: File): Promise<void> {
  if (navigator.canShare?.({ files: [archivo] })) {
    try { await navigator.share({ files: [archivo] }); return } catch (e) { if ((e as Error).name === 'AbortError') return }
  }
  descargar(archivo)
}

export const compartirTexto = (texto: string, nombre: string) => compartirArchivo(new File([texto], nombre, { type: 'text/plain' }))

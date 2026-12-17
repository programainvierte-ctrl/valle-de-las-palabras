/** Utilidades de iPad/Safari, siempre con detección de soporte. */

let cerrojo: WakeLockSentinel | null = null
let quiereDespierta = false

/** Mantiene la pantalla despierta (Screen Wake Lock). En la app instalada requiere iPadOS 18.4+. */
export async function pantallaDespierta(activar: boolean): Promise<boolean> {
  quiereDespierta = activar
  if (!('wakeLock' in navigator)) return false
  try {
    if (activar && !cerrojo) {
      cerrojo = await navigator.wakeLock.request('screen')
      cerrojo.addEventListener('release', () => { cerrojo = null })
    } else if (!activar && cerrojo) {
      await cerrojo.release()
      cerrojo = null
    }
    return true
  } catch {
    return false
  }
}

// El sistema suelta el cerrojo al pasar a segundo plano: se vuelve a pedir al volver.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && quiereDespierta) void pantallaDespierta(true)
})

/** ¿Se está usando como app instalada desde la pantalla de inicio? */
export function esAppInstalada(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
}

/** Pide almacenamiento persistente. En Safari puede devolver false: por eso la copia de seguridad es obligatoria. */
export async function pedirPersistencia(): Promise<boolean> {
  try {
    return (await navigator.storage?.persist?.()) ?? false
  } catch {
    return false
  }
}

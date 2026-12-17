import { registerSW } from 'virtual:pwa-register'

/** Hay versión nueva: solo se avisa en la Zona de mayores; nunca se interrumpe una sesión. */
let hayNueva = false
let actualizar: (() => Promise<void>) | null = null
const oyentes = new Set<() => void>()

export function iniciarActualizaciones() {
  const update = registerSW({
    immediate: true,
    onNeedRefresh() { hayNueva = true; oyentes.forEach((f) => f()) },
  })
  actualizar = () => update(true)
}

export const versionNueva = () => hayNueva
export const aplicarVersionNueva = () => actualizar?.()
export function alHaberVersionNueva(f: () => void) { oyentes.add(f); return () => { oyentes.delete(f) } }

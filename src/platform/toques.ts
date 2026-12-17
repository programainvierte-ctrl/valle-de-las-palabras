/**
 * Evita el «toque que se cuela»: los botones de la niña responden al apoyar el dedo, y si eso cambia de pantalla,
 * el navegador entrega después un clic a lo que haya aparecido debajo (una casilla, un botón del adulto).
 * Se descarta todo clic que no pertenezca al mismo elemento que se empezó a tocar.
 */
export function protegerToques(doc: Document = document): void {
  let inicio: Element | null = null
  doc.addEventListener('pointerdown', (e) => { inicio = e.target instanceof Element ? e.target : null }, true)
  doc.addEventListener('click', (e) => {
    if (e.detail === 0 || !inicio) return // teclado o clic lanzado por la propia app
    if (clicAjeno(inicio, e.target)) { e.preventDefault(); e.stopPropagation() }
  }, true)
}

export function clicAjeno(inicio: Element, destino: EventTarget | null): boolean {
  if (!(destino instanceof Element)) return false
  if (!inicio.isConnected) return true // lo que se tocó ya no está: la pantalla ha cambiado
  if (inicio === destino || inicio.contains(destino) || destino.contains(inicio)) return false
  const marco = inicio.closest('label, button')
  return !(marco && marco.contains(destino))
}

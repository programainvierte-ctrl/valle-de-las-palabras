import { Component, type ReactNode } from 'react'

/**
 * Red de seguridad: si una pantalla falla, la niña nunca ve una pantalla en blanco ni un mensaje de error.
 * Se avisa hacia arriba (volver al mapa, recargar) y no se pinta nada.
 */
export class RedDeSeguridad extends Component<{ alFallar: () => void; children: ReactNode }, { fallo: boolean }> {
  state = { fallo: false }
  static getDerivedStateFromError() { return { fallo: true } }
  componentDidCatch(error: unknown) {
    console.error('Fallo en una pantalla', error)
    this.props.alFallar()
  }
  render() { return this.state.fallo ? null : this.props.children }
}

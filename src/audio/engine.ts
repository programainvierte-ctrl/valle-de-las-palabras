/**
 * Motor de sonido: síntesis propia con Web Audio, sin archivos ni internet.
 * Timbre tipo marimba/kalimba y escala pentatónica para que todo suene consonante.
 * El AudioContext se crea o reanuda en el primer toque («Jugar»).
 */

// Pentatónica mayor de Do (C D E G A), en Hz, de grave a agudo.
export const PENTATONICA = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0]

const VOLUMEN_MAX = 0.35 // volumen contenido

class MotorAudio {
  private ctx: AudioContext | null = null
  private salida: GainNode | null = null
  efectos = true
  musica = true

  /** Llamar siempre dentro de un gesto del usuario. */
  async despertar(): Promise<void> {
    if (!this.ctx) {
      this.ctx = new AudioContext()
      this.salida = this.ctx.createGain()
      this.salida.gain.value = VOLUMEN_MAX
      // Compresor suave: nada estridente.
      const comp = this.ctx.createDynamicsCompressor()
      comp.threshold.value = -18
      comp.ratio.value = 4
      this.salida.connect(comp).connect(this.ctx.destination)
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void this.ctx?.resume()
      })
      // iPadOS deja el sonido «interrumpido» tras bloquear la pantalla o una llamada: se reanuda con el siguiente toque.
      const reanudar = () => { if (this.ctx && this.ctx.state !== 'running') void this.ctx.resume() }
      document.addEventListener('touchend', reanudar, true)
      document.addEventListener('click', reanudar, true)
    }
    if (this.ctx.state !== 'running') await this.ctx.resume()
  }

  get listo(): boolean {
    return this.ctx?.state === 'running'
  }

  /** Una nota de marimba: seno + armónico corto, ataque blando y cola larga. */
  nota(frecuencia: number, cuando = 0, duracion = 1.2, volumen = 0.5): void {
    if (!this.ctx || !this.salida) return
    const t = this.ctx.currentTime + cuando
    const env = this.ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(volumen, t + 0.015)
    env.gain.exponentialRampToValueAtTime(0.0001, t + duracion)
    env.connect(this.salida)

    const fundamental = this.ctx.createOscillator()
    fundamental.type = 'sine'
    fundamental.frequency.value = frecuencia
    fundamental.connect(env)

    // Armónico de marimba (~4x), que se apaga enseguida.
    const brillo = this.ctx.createGain()
    brillo.gain.setValueAtTime(volumen * 0.25, t)
    brillo.gain.exponentialRampToValueAtTime(0.0001, t + 0.18)
    const armonico = this.ctx.createOscillator()
    armonico.type = 'sine'
    armonico.frequency.value = frecuencia * 3.98
    armonico.connect(brillo).connect(this.salida)

    for (const o of [fundamental, armonico]) {
      o.start(t)
      o.stop(t + duracion + 0.05)
    }
  }

  /** Respuesta a un toque: una nota pentatónica al azar, suave. */
  toque(): void {
    if (!this.efectos) return
    const f = PENTATONICA[Math.floor(Math.random() * 5) + 3]
    this.nota(f, 0, 0.9, 0.35)
  }

  /** Celebración suave: tres notas ascendentes, lentas. */
  celebracion(): void {
    if (!this.efectos) return
    ;[0, 2, 4].forEach((i, n) => this.nota(PENTATONICA[i + 3], n * 0.22, 1.4, 0.3))
  }

  private ambienteT: number | null = null
  /** Música de fondo muy suave: notas graves, sueltas y lentas. Respeta el interruptor «Música». */
  ambiente(encender: boolean): void {
    if (this.ambienteT !== null) { clearInterval(this.ambienteT); this.ambienteT = null }
    if (!encender) return
    let paso = 0
    const frase = [0, 2, 4, 2, 1, 3, 4, 3] // sube y baja, siempre consonante
    this.ambienteT = window.setInterval(() => {
      if (!this.musica || !this.listo || document.visibilityState !== 'visible') return
      const n = frase[paso++ % frase.length]
      this.nota(PENTATONICA[n] / 2, 0, 3.2, 0.07)
      if (paso % 4 === 0) this.nota(PENTATONICA[n + 2] / 2, 0.9, 3, 0.05)
    }, 2600)
  }

  /** Campanita del final del Tiempo Especial. */
  campanita(): void {
    this.nota(PENTATONICA[7], 0, 2.5, 0.3)
    this.nota(PENTATONICA[9], 0.5, 2.5, 0.2)
  }
}

export const audio = new MotorAudio()

/**
 * Voz de los personajes: usa la voz en español que trae el propio iPad (sin internet y sin grabar nada).
 * Habla con calma y hace una pausa en cada « · » del guion, igual que se le pide al adulto.
 */

const RITMO = 0.82 // algo más pausado que lo normal
const TONO = 1.15

class Voz {
  activa = true
  private elegida: SpeechSynthesisVoice | null = null

  private get sintesis(): SpeechSynthesis | null {
    return typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
  }

  get disponible(): boolean {
    return !!this.sintesis
  }

  private buscarVoz(): SpeechSynthesisVoice | null {
    const s = this.sintesis
    if (!s) return null
    if (this.elegida) return this.elegida
    const voces = s.getVoices()
    this.elegida =
      voces.find((v) => v.lang === 'es-ES' && /m[oó]nica|marisol|paulina|helena/i.test(v.name)) ??
      voces.find((v) => v.lang === 'es-ES') ??
      voces.find((v) => v.lang.startsWith('es')) ??
      null
    return this.elegida
  }

  /** En iPad la voz solo se desbloquea dentro de un toque: se llama desde «Jugar». */
  despertar(): void {
    const s = this.sintesis
    if (!s) return
    s.getVoices()
    const u = new SpeechSynthesisUtterance(' ')
    u.volume = 0
    s.speak(u)
  }

  /** Dice el texto, troceado en las pausas « · ». Corta lo que estuviera diciendo antes. */
  decir(texto: string): void {
    const s = this.sintesis
    if (!s || !this.activa) return
    s.cancel()
    const voz = this.buscarVoz()
    const trozos = texto.split('·').map((t) => t.replace(/[«»]/g, '').trim()).filter(Boolean)
    for (const t of trozos) {
      const u = new SpeechSynthesisUtterance(t)
      u.lang = voz?.lang ?? 'es-ES'
      if (voz) u.voice = voz
      u.rate = RITMO
      u.pitch = TONO
      s.speak(u)
    }
  }

  callar(): void {
    this.sintesis?.cancel()
  }
}

export const voz = new Voz()

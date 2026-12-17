import { db, hoy } from './db'
import type { ContadorFeedback, Severidad } from './modelo'

type Tipo = ContadorFeedback['tipo']

/** Suma uno a un contador de feedback del día. */
export async function contar(tipo: Tipo, contexto: ContadorFeedback['contexto'], fecha = hoy()): Promise<void> {
  const prev = (await db.feedback.where('fecha').equals(fecha).toArray()).find((c) => c.tipo === tipo && c.contexto === contexto)
  if (prev) await db.feedback.update(prev.id!, { n: prev.n + 1 })
  else await db.feedback.add({ fecha, contexto, tipo, n: 1 })
}

export function resumenFeedback(cs: ContadorFeedback[]) {
  const suma = (f: (c: ContadorFeedback) => boolean) => cs.filter(f).reduce((s, c) => s + c.n, 0)
  const suave = suma((c) => c.tipo === 'elogio' || c.tipo === 'pregunta' || c.tipo === 'reconocer')
  const tart = suma((c) => c.tipo === 'reconocer-tart' || c.tipo === 'autocorreccion')
  const total = suave + tart
  return { suave, tart, proporcion: total ? suave / total : null, naturales: suma((c) => c.contexto === 'natural' && c.tipo !== 'no-gusto'), noGusto: suma((c) => c.tipo === 'no-gusto') }
}

/**
 * Criterio orientativo de Fase 2 (Lidcombe): en los últimos 7 días, todos los SR entre 0 y 1
 * y al menos cuatro a 0. Devuelve el dato; nunca declara el paso de fase.
 */
export function criteriosFase2(regs: Severidad[], hasta = hoy()) {
  const fin = new Date(hasta + 'T12:00:00')
  const dias: string[] = []
  for (let i = 0; i < 7; i++) dias.push(hoy(new Date(fin.getTime() - i * 86400000)))
  const ult = regs.filter((r) => dias.includes(r.fecha))
  const ceros = ult.filter((r) => r.tipico === 0).length
  const todos01 = ult.every((r) => r.tipico <= 1)
  return { registrados: ult.length, ceros, todos01, cumple: ult.length === 7 && todos01 && ceros >= 4 }
}

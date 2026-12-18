import { useState, type ReactNode } from 'react'
import { Calma, Chispa, Lia, Roco } from '../characters'
import { AYUDA, VECES_AYUDA_AUTOMATICA } from '../content/ayuda'
import type { ModuloJuego } from '../games/tipos'
import './ayuda.css'

const clave = (id: string) => `valle-ayuda-${id}`
export const vecesVista = (id: string) => Number(localStorage.getItem(clave(id)) ?? 0)
const marcarVista = (id: string) => localStorage.setItem(clave(id), String(vecesVista(id) + 1))
/** Las primeras veces que se abre un juego, la explicación sale sola. */
export const tocaAyuda = (id: string) => vecesVista(id) < VECES_AYUDA_AUTOMATICA

/** Tarjeta para el adulto al abrir un juego: de qué va, qué toca ella, qué haces tú y cuándo acaba. */
export function AyudaJuego({ juego, alCerrar }: { juego: ModuloJuego; alCerrar: () => void }) {
  const a = AYUDA[juego.id]
  if (!a) return null
  const cerrar = () => { marcarVista(juego.id); alCerrar() }
  return (
    <div className="ayuda-fondo" role="dialog" aria-label={`Cómo se juega: ${juego.nombre}`}>
      <div className="ayuda-tarjeta aparece">
        <p className="ayuda-para">Para el adulto</p>
        <h2>{juego.nombre}</h2>
        <p className="ayuda-de-que">{a.deQueVa}</p>
        <dl>
          <dt>👧 Ella</dt><dd>{a.ella}</dd>
          <dt>🧑 Tú</dt><dd>{a.tu}</dd>
          <dt>🏁 Termina</dt><dd>{a.fin}</dd>
        </dl>
        <p className="ayuda-recuerda">Abajo, la franja rosa te va diciendo qué decir. La casita de arriba vuelve al mapa cuando queráis.</p>
        <button className="ayuda-boton" onClick={cerrar}>¡A jugar!</button>
      </div>
    </div>
  )
}

/** Botón pequeño «?» para volver a ver la explicación del juego. */
export function BotonAyuda({ alTocar }: { alTocar: () => void }) {
  return <button className="ayuda-interrogante" onClick={alTocar} aria-label="Cómo se juega">?</button>
}

const GUIA_VISTA = 'valle-guia-vista'
export const guiaVista = () => localStorage.getItem(GUIA_VISTA) === '1'

/** Guía de bienvenida: cómo funciona la app, en cinco pantallas. Sale la primera vez y desde «¿Cómo se juega?». */
export function GuiaInicial({ alTerminar }: { alTerminar: () => void }) {
  const [paso, setPaso] = useState(0)
  const pasos: { titulo: string; dibujo: ReactNode; texto: ReactNode }[] = [
    {
      titulo: 'Se juega juntos',
      dibujo: <div className="guia-dibujos"><Lia pose="saludando" tamano={150} /><Roco pose="saludando" tamano={160} /></div>,
      texto: <>
        <p>Es un juego para jugar <strong>un adulto y la niña, sentados juntos</strong> delante del iPad, unos 10 minutos.</p>
        <p><strong>Ella toca los dibujos</strong> (no necesita leer). <strong>Tú la acompañas</strong>: le hablas con calma, comentas lo que hace y esperas a que conteste si quiere. No hace falta que ella hable para avanzar.</p>
      </>,
    },
    {
      titulo: 'La franja rosa es para ti',
      dibujo: <div className="guia-franja">
        <span className="franja-etiqueta">📖 Léeselo en voz alta</span>
        <strong>Calma tiene · un cuento nuevo.</strong>
        <span className="franja-pie">Toca aquí para ver la siguiente (1 de 3) ›</span>
      </div>,
      texto: <>
        <p>Abajo siempre hay una franja con lo que puedes decir. <strong>Arriba de la frase pone qué hacer</strong>:</p>
        <ul>
          <li>📖 <strong>Léeselo</strong> en voz alta. El punto (·) es una pausa.</li>
          <li>🔊 <strong>Lo dice el personaje</strong> (sale si la voz está encendida). Puedes repetirlo.</li>
          <li>💬 <strong>Díselo y espera</strong>, ❓ <strong>pregúntale y espera</strong>, ⏸ <strong>empieza la frase</strong> y deja que la acabe.</li>
          <li>💡 <strong>Solo para ti</strong>: un consejo, no se lee.</li>
        </ul>
        <p><strong>Toca la franja</strong> para pasar a la siguiente frase.</p>
      </>,
    },
    {
      titulo: 'El mapa del valle',
      dibujo: <div className="guia-dibujos"><Lia pose="saludando" tamano={95} /><Calma pose="saludando" tamano={95} /><Roco pose="saludando" tamano={105} /><Chispa pose="saludando" tamano={90} /></div>,
      texto: <>
        <p>Cada amigo vive en un sitio y tiene sus juegos: <strong>Lía</strong> en el castillo, <strong>Calma</strong> (la tortuga) en el estanque, <strong>Roco</strong> (el oso) en el bosque, <strong>Chispa</strong> (la dragoncita) en las nubes, y la plaza con su toldo.</p>
        <p><strong>Ella elige</strong> a quién tocar. Si un sitio tiene varios juegos, salen sus dibujos con el nombre debajo. Lo que brilla es lo que os proponemos hoy, pero todo vale.</p>
        <p>Al abrir cada juego, las primeras veces, sale una tarjeta que explica cómo se juega. Luego la tienes en el botón <strong>?</strong> de la esquina.</p>
      </>,
    },
    {
      titulo: 'Los botones',
      dibujo: <div className="guia-botones"><span className="guia-boton">🏠</span><span className="guia-boton rosa">♥</span><span className="guia-boton">🔒</span><span className="guia-boton">?</span></div>,
      texto: <ul>
        <li>🏠 <strong>La casita</strong> (arriba, en el centro): vuelve al mapa.</li>
        <li>♥ <strong>El corazón</strong> (junto a la franja): tócalo justo después de decirle algo bonito («¡qué bien lo has buscado!»). El personaje lo celebra contigo.</li>
        <li>🔒 <strong>El candado</strong> (esquina): solo mayores. Mantenlo pulsado 3 segundos para entrar en la Zona de mayores (ajustes, registro, logopeda).</li>
        <li>❓ <strong>El interrogante</strong>: cómo se juega el juego que tenéis delante.</li>
      </ul>,
    },
    {
      titulo: 'Sonido y final',
      dibujo: <div className="guia-dibujos"><Calma pose="sonolienta" tamano={130} /></div>,
      texto: <>
        <p>Hay <strong>música suave</strong> y los personajes <strong>dicen en voz alta</strong> las frases del cuento (con la voz del iPad). Si no oís nada, <strong>quitad el modo silencio</strong> del iPad y subid el volumen. La voz se puede apagar en Zona de mayores → Ajustes.</p>
        <p>Cuando el cielo se pone de noche, se acaba el rato: ella toca la luna y los amigos se van a dormir. Después os sale una pregunta rápida a vosotros: ¿qué tal ha ido?</p>
      </>,
    },
  ]
  const ultimo = paso === pasos.length - 1
  const terminar = () => { localStorage.setItem(GUIA_VISTA, '1'); alTerminar() }
  const p = pasos[paso]
  return (
    <main className="guia">
      <div className="guia-tarjeta" key={paso}>
        <p className="ayuda-para">Cómo se juega · {paso + 1} de {pasos.length}</p>
        <h2>{p.titulo}</h2>
        {p.dibujo}
        <div className="guia-texto">{p.texto}</div>
        <div className="guia-navegar">
          {paso > 0 ? <button className="m-boton-sec" onClick={() => setPaso(paso - 1)}>‹ Atrás</button> : <button className="m-boton-sec" onClick={terminar}>Saltar</button>}
          <button className="ayuda-boton" onClick={() => (ultimo ? terminar() : setPaso(paso + 1))}>{ultimo ? '¡Entendido, a jugar!' : 'Siguiente ›'}</button>
        </div>
      </div>
    </main>
  )
}

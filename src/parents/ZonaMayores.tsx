import { useEffect, useState, type ReactNode } from 'react'
import { diasDesde } from '../data/copia'
import { useSeveridad } from '../data/hooks'
import type { Ajustes } from '../data/modelo'
import { alHaberVersionNueva, aplicarVersionNueva, versionNueva } from '../platform/actualizacion'
import { ConLogopeda } from './ConLogopeda'
import { AjustesPantalla } from './AjustesPantalla'
import { Evolucion } from './Evolucion'
import { Hoy } from './Hoy'
import { Aprende } from './Aprende'
import { Informe } from './Informe'
import { SemanaTE } from './SemanaTE'
import './mayores.css'

export type Seccion = { id: string; nombre: string; render: () => ReactNode }

export function ZonaMayores({ ajustes, alSalir, alRepasarBienvenida, alTiempoEspecial, extra = [] }: {
  ajustes: Ajustes; alSalir: () => void; alRepasarBienvenida: () => void; alTiempoEspecial: () => void; extra?: Seccion[]
}) {
  const regs = useSeveridad()
  const [nueva, setNueva] = useState(versionNueva())
  useEffect(() => alHaberVersionNueva(() => setNueva(true)), [])
  const secciones: Seccion[] = [
    { id: 'hoy', nombre: 'Hoy', render: () => <Hoy ajustes={ajustes} /> },
    { id: 'evolucion', nombre: 'Evolución', render: () => <Evolucion ajustes={ajustes} regs={regs} /> },
    { id: 'te', nombre: 'Tiempo Especial', render: () => <SemanaTE ajustes={ajustes} alEmpezar={alTiempoEspecial} /> },
    { id: 'aprende', nombre: 'Aprende', render: () => <Aprende /> },
    { id: 'informe', nombre: 'Informe', render: () => <Informe ajustes={ajustes} regs={regs} /> },
    { id: 'logopeda', nombre: ajustes.enfoque.tipo !== 'base' && ajustes.enfoque.activadoEl ? 'Con logopeda' : 'Logopeda', render: () => <ConLogopeda ajustes={ajustes} regs={regs} /> },
    ...extra,
    { id: 'ajustes', nombre: 'Ajustes', render: () => <AjustesPantalla ajustes={ajustes} alRepasarBienvenida={alRepasarBienvenida} /> },
  ]
  const [sec, setSec] = useState('hoy')
  const dias = diasDesde(ajustes.ultimaCopia)
  const recordarCopia = regs.length > 0 && (dias === null ? regs.length >= 7 : dias > 30)

  return (
    <main className="mayores">
      <header className="m-cabecera no-imprimir">
        <h1>Zona de mayores</h1>
        <button className="m-boton" onClick={alSalir}>Volver al valle</button>
      </header>
      {nueva && (
        <div className="m-banda">Hay una versión nueva de la app.
          <button className="m-boton-sec" onClick={() => aplicarVersionNueva()}>Actualizar ahora</button>
        </div>
      )}
      {recordarCopia && (
        <div className="m-banda">{dias === null ? 'Aún no habéis hecho ninguna copia de seguridad.' : `Hace ${dias} días de la última copia de seguridad.`}
          <button className="m-boton-sec" onClick={() => setSec('ajustes')}>Hacerla</button>
        </div>
      )}
      <nav className="m-pestanas no-imprimir">
        {secciones.map((s) => <button key={s.id} className={sec === s.id ? 'sel' : ''} onClick={() => setSec(s.id)}>{s.nombre}</button>)}
      </nav>
      <div className="m-contenido">{secciones.find((s) => s.id === sec)?.render()}</div>
    </main>
  )
}

import Link from 'next/link'
import Boton from './boton'

export default function BarraNavegador() {

    const enlaces = [
        { nombre: 'Inicio', destino: '/' },
        { nombre: 'Vuelos', destino: '/vuelos' },
        { nombre: 'Mis Vuelos', destino: '/misVuelos' },
        { nombre: 'About', destino: '/about' }
    ]

    return (
        <header>
            <nav>
                <ul style={{ display: 'flex', flexDirection: 'line', listStyle: 'none', padding: 0 }}>
                    {enlaces.map((enlace) => (
                        <li key={enlace.destino}>
                            <Link href={enlace.destino}>
                                <Boton texto={enlace.nombre} />
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    )
}
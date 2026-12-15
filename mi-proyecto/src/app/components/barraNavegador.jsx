import Link from "next/link";

export default function BarraNavegador() {
    return (
        <header className="site-header">
            <nav
                className="nav-inner"
                aria-label="Navegación principal"
            >
                <Link
                    href="/"
                    className="brand"
                    aria-label="Sueña Volando, inicio"
                >
                    <span
                        className="brand-mark"
                        aria-hidden="true"
                    >
                        ✳
                    </span>

                    <span>
                        sueña<span>volando</span>

                        <small>
                            VIAJES QUE INSPIRAN
                        </small>
                    </span>
                </Link>

                <div className="nav-links">
                    <Link href="/">
                        Inicio
                    </Link>

                    <Link href="/vuelos">
                        Vuelos
                    </Link>

                    <Link href="/misVuelos">
                        Mis vuelos
                    </Link>

                    <Link href="/about">
                        About Us
                    </Link>
                </div>
            </nav>
        </header>
    );
}
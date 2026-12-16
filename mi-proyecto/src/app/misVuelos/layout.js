import Link from "next/link";

export default function MisVuelosLayout({ children }) {
    return (
        <>
            <nav
                className="page-container vuelos-nav"
                aria-label="Navegación de reservas"
            >
                <Link href="/vuelos">
                    Reservar otro vuelo
                </Link>

                {" · "}

                <Link href="/about">
                    Sobre Sueña Volando
                </Link>
            </nav>

            {children}
        </>
    );
}
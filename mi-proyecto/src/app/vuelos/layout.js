import Link from "next/link";

export default function VuelosLayout({ children }) {
    return (
        <>
            <nav
                className="page-container vuelos-nav"
                aria-label="Navegación de vuelos"
            >
                <Link href="/vuelos">
                    Ver todos los vuelos
                </Link>
            </nav>

            {children}
        </>
    );
}
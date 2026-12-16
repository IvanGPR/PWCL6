import Link from "next/link";

export default function VuelosLayout({ children }) {
    return (
        <>
            <header className="page-container">

                <nav
                    className="vuelos-nav"
                    aria-label="Navegación de vuelos"
                >

                    <Link href="/misVuelos">
                        Consultar mis reservas
                    </Link>
                </nav>
            </header>

            {children}
        </>
    );
}
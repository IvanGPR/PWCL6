import Link from "next/link";

export default function NotFound() {
    return (
        <main className="page-container inner-page">
            <p className="eyebrow">
                ERROR 404
            </p>

            <h1>
                Página o vuelo no encontrado
            </h1>

            <p className="page-intro">
                No hemos encontrado lo que buscas. Puedes consultar
                los vuelos disponibles.
            </p>

            <Link
                href="/vuelos"
                className="button-link"
            >
                Ver vuelos
            </Link>
        </main>
    );
}
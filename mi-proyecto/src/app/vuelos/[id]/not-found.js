import Link from "next/link";

export default function VueloNoEncontrado() {
    return (
        <main className="page-container inner-page">
            <p className="eyebrow">VUELO NO ENCONTRADO</p>

            <h1>No encontramos ese vuelo</h1>

            <p className="page-intro">
                Revisa los vuelos disponibles para elegir otro destino.
            </p>

            <Link href="/vuelos" className="button-link">
                Ver vuelos disponibles
            </Link>
        </main>
    );
}
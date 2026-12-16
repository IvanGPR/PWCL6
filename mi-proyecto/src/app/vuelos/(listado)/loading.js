export default function Loading() {
    return (
        <main
            className="page-container inner-page"
            aria-busy="true"
        >
            <p className="eyebrow">BUSCANDO TU PRÓXIMO DESTINO</p>

            <h1>Cargando vuelos</h1>

            <p role="status">
                Estamos preparando los vuelos disponibles...
            </p>
        </main>
    );
}
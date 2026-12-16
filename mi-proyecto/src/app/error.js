"use client";

export default function Error({ retry }) {
    return (
        <main className="page-container inner-page">
            <p className="eyebrow">
                ALGO HA SALIDO MAL
            </p>

            <h1>
                No se ha podido cargar la página
            </h1>

            <p className="page-intro">
                Ha ocurrido un error. Inténtalo de nuevo.
            </p>

            <button
                type="button"
                className="button-link"
                onClick={retry}
            >
                Volver a intentarlo
            </button>
        </main>
    );
}
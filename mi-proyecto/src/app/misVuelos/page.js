import BuscadorMisVuelos from "../components/buscadorMisVuelos";

export const metadata = {title: "Mis vuelos"};

export default function MisVuelosPage() {
    return (
        <main className="page-container inner-page">
            <p className="eyebrow">
                TUS PRÓXIMAS AVENTURAS
            </p>

            <h1>
                Mis <em>vuelos</em>
            </h1>

            <p className="page-intro">
                Consulta los detalles de tus reservas.
            </p>

            <BuscadorMisVuelos />
        </main>
    );
}
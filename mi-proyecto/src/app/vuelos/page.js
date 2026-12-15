import FormularioVuelos from "../components/formularioVuelos";
import ListaVuelos from "../components/listaVuelos";

export const metadata = { title: "Vuelos" };
const baseUrl = process.env.APP_URL || "http://localhost:3000";

export default async function Vuelos({ searchParams }) {
    const filtros = await searchParams;
    const query = new URLSearchParams(filtros).toString();

    const res = await fetch(
        `${baseUrl}/api/vuelos?${query}`,
        {
            cache: "no-store",
        }
    );

    if (!res.ok) {
        throw new Error("No se han podido obtener los vuelos");
    }

    const vuelos = await res.json();
    const numViajeros = filtros.numViajeros || "1";

    return (
 <main className="page-container inner-page">
            <p className="eyebrow">
                ENCUENTRA TU PRÓXIMA AVENTURA
            </p>

            <h1>
                Vuelos <em>disponibles</em>
            </h1>

            <p className="page-intro">
                Tu próximo destino está a un vuelo de distancia.
            </p>

            <FormularioVuelos />

            <ListaVuelos
                vuelos={vuelos}
                numViajeros={numViajeros}
            />
        </main>
    );
}
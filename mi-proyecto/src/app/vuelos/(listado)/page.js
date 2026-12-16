import FormularioVuelos from "@/app/components/formularioVuelos";
import ListaVuelos from "@/app/components/listaVuelos";
import { obtenerVuelos } from "@/app/lib/vuelos/consultas";

export const metadata = { title: "Vuelos" };

export default async function Vuelos({ searchParams }) {
    const filtros = await searchParams;

    const vuelos = obtenerVuelos(filtros);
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
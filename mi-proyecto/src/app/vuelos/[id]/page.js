import Link from "next/link";
import FormularioVuelos from "../components/formularioVuelos";
import Boton from "../components/boton";

export const metadata = { title: "Comprando Vuelo" };

export default async function Vuelo({ searchParams }) {
    const filtros = await searchParams;
    const query = new URLSearchParams(filtros).toString();

    const res = await fetch(`http://localhost:3000/api/vuelos?${query}`, {
        cache: "no-store",
    });
    const vuelos = await res.json();

    return (
        <main>
            <h1>Vuelos disponibles</h1>
            <FormularioVuelos />

            <section>
                {vuelos.length === 0 ? (
                    <p>No se encontraron vuelos con esos criterios.</p>
                ) : (
                    vuelos.map((vuelo) => (
                        <article key={vuelo.id}>
                            <h2>
                                Vuelo {vuelo.numeroVuelo}: {vuelo.origen} → {vuelo.destino}
                            </h2>

                            <p>
                                <strong>Ida ({vuelo.ida}):</strong> {vuelo.horaSalidaIda} - {vuelo.horaLlegadaIda}
                            </p>

                            {vuelo.vuelta && (
                                <p>
                                    <strong>Vuelta ({vuelo.vuelta}):</strong> {vuelo.horaSalidaVuelta} - {vuelo.horaLlegadaVuelta}
                                </p>
                            )}

                            <p>
                                <strong>Equipaje:</strong> {vuelo.conMaleta ? "Incluye maleta" : "Solo equipaje de mano"} |{" "}
                                <strong>Precio:</strong> {vuelo.precio}€
                            </p>

                            <Link href={`/vuelos/${vuelo.numeroVuelo}`}>
                                <Boton texto="COMPRAR VUELO" />
                            </Link>
                        </article>
                    ))
                )}
            </section>
        </main>
    );
}
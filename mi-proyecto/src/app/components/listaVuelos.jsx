import Link from "next/link";
import Boton from "./boton";

export default function ListaVuelos({ vuelos, numViajeros }) {
    if (vuelos.length === 0) {
        return <p>No se encontraron vuelos con esos criterios.</p>;
    }

    return (
        <section>
            {vuelos.map((vuelo) => (
                <article key={vuelo.id}>
                    <h2>
                        Vuelo {vuelo.id}: {vuelo.origen} → {vuelo.destino}
                    </h2>

                    <p>
                        <strong>Ida ({vuelo.ida}):</strong>{" "}
                        {vuelo.horaSalidaIda} - {vuelo.horaLlegadaIda}
                    </p>

                    {vuelo.vuelta && (
                        <p>
                            <strong>Vuelta ({vuelo.vuelta}):</strong>{" "}
                            {vuelo.horaSalidaVuelta} - {vuelo.horaLlegadaVuelta}
                        </p>
                    )}

                    <p>
                        <strong>Equipaje:</strong>{" "}
                        {vuelo.conMaleta
                            ? "Incluye maleta"
                            : "Solo equipaje de mano"}
                        {" | "}
                        <strong>Precio por pasajero:</strong>{" "}
                        {vuelo.precio} €
                    </p>

                    <Link
                        href={`/vuelos/${vuelo.id}?numViajeros=${encodeURIComponent(
                            numViajeros
                        )}`}
                    >
                        <Boton texto="COMPRAR VUELO" />
                    </Link>
                </article>
            ))}
        </section>
    );
}
import { notFound } from "next/navigation";
import FormularioCompra from "../../components/formularioCompra";

export default async function DetalleVueloPage({ params }) {

    const { id } = await params;

    const res = await fetch(`http://localhost:3000/api/vuelos/${id}`, {
        cache: "no-store",
    });

    if (!res.ok) {
        notFound();
    }

    const vuelo = await res.json();

    return (
        <main>
            <h1>Reserva del vuelo {vuelo.numeroVuelo}</h1>

            <section className="resumen-vuelo">
                <h2>
                    {vuelo.origen} → {vuelo.destino}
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
                    <strong>Equipaje:</strong> {vuelo.conMaleta ? "Incluye maleta facturada" : "Solo equipaje de mano"}
                </p>
                <p>
                    <strong>Plazas disponibles:</strong> {vuelo.numViajeros}
                </p>
                <p>
                    <strong>Precio por pasajero:</strong> {vuelo.precio}€
                </p>
            </section>

            <hr />

            <section className="seccion-compra">
                <h2>Datos del comprador</h2>
                <FormularioCompra vuelo={vuelo} />
            </section>
        </main>
    );
}
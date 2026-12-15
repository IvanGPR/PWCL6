export default function ResumenVuelo({ vuelo }) {
    return (
        <section className="resumen-vuelo">
            <h2>
                {vuelo.origen} → {vuelo.destino}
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
                    ? "Incluye maleta facturada"
                    : "Solo equipaje de mano"}
            </p>

            <p>
                <strong>Plazas disponibles:</strong> {vuelo.numViajeros}
            </p>

            <p>
                <strong>Precio por pasajero:</strong> {vuelo.precio} €
            </p>
        </section>
    );
}
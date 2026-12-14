import FormularioBuscarMisVuelos from "../components/formularioBuscarMisVuelos";

export const metadata = { title: "Mis Vuelos" };

export default async function MisVuelosPage({ searchParams }) {

    const filtros = await searchParams;
    const query = new URLSearchParams(filtros).toString();

    const res = await fetch(`http://localhost:3000/api/misVuelos?${query}`, {
        cache: "no-store",
    });
    const reservas = await res.json();

    return (
        <main>
            <h1>Mis Vuelos Reservados</h1>


            <FormularioBuscarMisVuelos />

            <section>
                {reservas.length === 0 ? (
                    <p>No se encontraron reservas con esos datos.</p>
                ) : (
                    reservas.map((reserva) => (
                        <article key={reserva.idReserva}>
                            <h2>Reserva #{reserva.idReserva}</h2>

                            <p>
                                <strong>Pasajero:</strong> {reserva.nombre} {reserva.apellidos} (DNI: {reserva.dni})
                            </p>
                            <p>
                                <strong>Email:</strong> {reserva.email} |{" "}
                                <strong>Fecha de compra:</strong> {reserva.fechaCompra}
                            </p>

                            {reserva.vuelo && (
                                <div>
                                    <h3>
                                        Vuelo {reserva.vuelo.numeroVuelo}: {reserva.vuelo.origen} → {reserva.vuelo.destino}
                                    </h3>
                                    <p>
                                        <strong>Ida ({reserva.vuelo.ida}):</strong> {reserva.vuelo.horaSalidaIda} - {reserva.vuelo.horaLlegadaIda}
                                    </p>
                                    {reserva.vuelo.vuelta && (
                                        <p>
                                            <strong>Vuelta ({reserva.vuelo.vuelta}):</strong> {reserva.vuelo.horaSalidaVuelta} - {reserva.vuelo.horaLlegadaVuelta}
                                        </p>
                                    )}
                                    <p>
                                        <strong>Equipaje:</strong> {reserva.vuelo.conMaleta ? "Incluye maleta" : "Solo equipaje de mano"} |{" "}
                                        <strong>Precio:</strong> {reserva.vuelo.precio}€
                                    </p>
                                </div>
                            )}
                        </article>
                    ))
                )}
            </section>
        </main>
    );
}
"use client";

import { useState } from "react";

import FormularioBuscarMisVuelos from "./formularioBuscarMisVuelos";

export default function BuscadorMisVuelos() {
    const [reservas, setReservas] = useState([]);
    const [buscado, setBuscado] = useState(false);
    const [buscando, setBuscando] = useState(false);
    const [errorBusqueda, setErrorBusqueda] = useState("");

    async function buscarReservas(data) {
        setErrorBusqueda("");
        setBuscado(false);
        setReservas([]);
        setBuscando(true);

        try {
            const respuesta = await fetch("/api/misVuelos/buscar", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                setErrorBusqueda(
                    resultado.error || "No se ha podido realizar la búsqueda"
                );

                return;
            }

            setReservas(resultado);
            setBuscado(true);
        } catch (error) {
            setErrorBusqueda(
                "No se ha podido conectar con el servidor"
            );
        } finally {
            setBuscando(false);
        }
    }

    return (
        <>
            <FormularioBuscarMisVuelos
                onBuscar={buscarReservas}
                buscando={buscando}
            />

            {errorBusqueda && (
                <p role="alert">
                    {errorBusqueda}
                </p>
            )}

            {buscado && reservas.length === 0 && (
                <p>
                    No se encontraron reservas con esos datos.
                </p>
            )}

            <section className="flight-list reservation-list">
                {reservas.map((reserva) => (
                    <article
                        className="flight-card"
                        key={reserva.idReserva}
                    >
                        <h2>
                            Reserva #{reserva.idReserva}
                        </h2>

                        <p>
                            <strong>Pasajero:</strong>{" "}
                            {reserva.nombre} {reserva.apellidos}
                        </p>

                        <p>
                            <strong>DNI:</strong>{" "}
                            {reserva.dni}
                        </p>

                        <p>
                            <strong>Email:</strong>{" "}
                            {reserva.email}
                        </p>

                        <p>
                            <strong>Viajeros:</strong>{" "}
                            {reserva.pasajeros}
                        </p>

                        <p>
                            <strong>Precio total:</strong>{" "}
                            {reserva.precioTotal} €
                        </p>

                        <p>
                            <strong>Fecha de compra:</strong>{" "}
                            {reserva.fechaCompra}
                        </p>

                        {reserva.vuelo && (
                            <div>
                                <h3>
                                    Vuelo {reserva.vuelo.id}:{" "}
                                    {reserva.vuelo.origen} →{" "}
                                    {reserva.vuelo.destino}
                                </h3>

                                <p>
                                    <strong>
                                        Ida ({reserva.vuelo.ida}):
                                    </strong>{" "}
                                    {reserva.vuelo.horaSalidaIda} -{" "}
                                    {reserva.vuelo.horaLlegadaIda}
                                </p>

                                {reserva.vuelo.vuelta && (
                                    <p>
                                        <strong>
                                            Vuelta ({reserva.vuelo.vuelta}):
                                        </strong>{" "}
                                        {reserva.vuelo.horaSalidaVuelta} -{" "}
                                        {reserva.vuelo.horaLlegadaVuelta}
                                    </p>
                                )}

                                <p>
                                    <strong>Equipaje:</strong>{" "}
                                    {reserva.vuelo.conMaleta
                                        ? "Incluye maleta"
                                        : "Solo equipaje de mano"}
                                </p>
                            </div>
                        )}
                    </article>
                ))}
            </section>
        </>
    );
}
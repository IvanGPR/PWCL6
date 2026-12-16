import { misVuelos } from "./data";
import { vuelos } from "../vuelos/data";

function normalizar(texto) {
    return texto.trim().toLowerCase();
}

export function buscarReservas({ nombre, apellidos, dni }) {
    const reservas = misVuelos.filter((reserva) => {
        return (
            normalizar(reserva.nombre) === normalizar(nombre) &&
            normalizar(reserva.apellidos) === normalizar(apellidos) &&
            normalizar(reserva.dni) === normalizar(dni)
        );
    });

    return reservas.map((reserva) => {
        const vuelo = vuelos.find(
            (vuelo) => vuelo.id === reserva.vueloId
        );

        return {
            idReserva: reserva.idReserva,
            vueloId: reserva.vueloId,
            nombre: reserva.nombre,
            apellidos: reserva.apellidos,
            dni: reserva.dni,
            email: reserva.email,
            pasajeros: reserva.pasajeros,
            precioTotal: reserva.precioTotal,
            fechaCompra: reserva.fechaCompra,
            vuelo: vuelo || null,
        };
    });
}
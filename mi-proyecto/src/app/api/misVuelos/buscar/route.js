import { NextResponse } from "next/server";

import { vuelos } from "@/app/lib/vuelos/data";
import { misVuelos } from "@/app/lib/misVuelos/data";
import { esquemaMisVuelos } from "@/app/esquemaRegistro/esquemaMisVuelos";

export async function POST(request) {
    try {
        let body;
        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                {error: "El cuerpo de la petición debe ser un JSON válido"},
                {status: 400,}
            );
        }

        const validacion = esquemaMisVuelos.safeParse(body);

        if (!validacion.success) {
            return NextResponse.json(
                { error: "Introduce un nombre, apellidos y DNI válidos" },
                { status: 400 }
            );
        }

        const nombre = validacion.data.nombre.trim().toLowerCase();
        const apellidos = validacion.data.apellidos.trim().toLowerCase();
        const dni = validacion.data.dni.trim().toLowerCase();

        const reservasFiltradas = misVuelos.filter((reserva) => {
            const coincideNombre =reserva.nombre.trim().toLowerCase() === nombre;
            const coincideApellidos = reserva.apellidos.trim().toLowerCase() === apellidos;
            const coincideDni = reserva.dni.trim().toLowerCase() === dni;

            return coincideNombre && coincideApellidos && coincideDni;
        });

        const reservasCompletas = reservasFiltradas.map((reserva) => {
            const vuelo = vuelos.find((v) => v.id === reserva.vueloId);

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

        return NextResponse.json(reservasCompletas);
    } catch (error) {
        console.error("Error al buscar las reservas:", error);

        return NextResponse.json(
            { error: "Error interno al buscar las reservas" },
            { status: 500 }
        );
    }
}
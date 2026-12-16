import { NextResponse } from "next/server";
import { vuelos } from "@/app/lib/vuelos/data";
import { misVuelos } from "@/app/lib/misVuelos/data";
import {esquemaCompraVuelo,esquemaDatosReserva} from "@/app/esquemaRegistro/esquemaCompraVuelo";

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

        const validacion = esquemaCompraVuelo.safeParse(body);
        if (!validacion.success) {
            return NextResponse.json(
                { error: "Datos del comprador inválidos"},
                { status: 400 }
            );
        }
        
        const validacionReserva = esquemaDatosReserva.safeParse(body);

        if (!validacionReserva.success) {
            return NextResponse.json(
                { error: "El vuelo y el número de viajeros deben ser válidos" },
                { status: 400 }
            );
        }

        const { vueloId, numViajeros } = validacionReserva.data;

        const vuelo = vuelos.find((v) => v.id === vueloId);
        if (!vuelo) {
            return NextResponse.json(
                { error: "El vuelo seleccionado no existe" },
                { status: 404 }
            );
        }

        if (vuelo.numViajeros <  numViajeros) {
            return NextResponse.json(
                { error: "No quedan plazas disponibles en este vuelo" },
                { status: 409 }
            );
        }

        const siguienteId = misVuelos.length > 0
            ? Math.max(...misVuelos.map((reserva) => reserva.idReserva)) + 1
            : 1;
            
        const nuevaReserva = {
            idReserva: siguienteId,
            vueloId: vuelo.id,
            ...validacion.data,
            pasajeros: numViajeros,
            precioTotal: vuelo.precio * numViajeros,
            fechaCompra: new Date().toISOString(),
        };


        misVuelos.push(nuevaReserva);
        vuelo.numViajeros -= numViajeros;

        return NextResponse.json(nuevaReserva, { status: 201 });

    } catch (error) {
        return NextResponse.json(
            { error: "Error interno al procesar la compra" },
            { status: 500 }
        );
    }
}
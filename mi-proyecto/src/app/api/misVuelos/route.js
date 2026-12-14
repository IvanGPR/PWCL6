import { NextResponse } from "next/server";
import { vuelos } from "@/app/lib/vuelos/data";
import { misVuelos } from "@/app/lib/misVuelos/data";
import { esquemaCompraVuelo } from "@/app/esquemaRegistro/esquemaCompraVuelo";

export async function GET(request) {
    const { searchParams } = request.nextUrl;
    const nombre = searchParams.get("nombre")?.toLowerCase() || "";
    const apellidos = searchParams.get("apellidos")?.toLowerCase() || "";
    const dni = searchParams.get("dni")?.toLowerCase() || "";

    const reservasFiltradas = misVuelos.filter((reserva) => {
        const coincideNombre = !nombre || reserva.nombre.toLowerCase().includes(nombre);
        const coincideApellidos = !apellidos || reserva.apellidos.toLowerCase().includes(apellidos);
        const coincideDni = !dni || reserva.dni.toLowerCase().includes(dni);

        return coincideNombre && coincideApellidos && coincideDni;
    });

    const reservasCompletas = reservasFiltradas.map((reserva) => {
        const vueloInfo = vuelos.find((v) => v.id === reserva.vueloId);
        return {
            ...reserva,
            vuelo: vueloInfo || null,
        };
    });

    return NextResponse.json(reservasCompletas);
}


export async function POST(request) {
    try {
        const body = await request.json();

        const validacion = esquemaCompraVuelo.safeParse(body);
        if (!validacion.success) {
            return NextResponse.json(
                { error: "Datos del comprador inválidos" },
                { status: 400 }
            );
        }

        const vuelo = vuelos.find((v) => v.id === Number(body.vueloId));
        if (!vuelo) {
            return NextResponse.json(
                { error: "El vuelo seleccionado no existe" },
                { status: 404 }
            );
        }

        if (vuelo.numViajeros <= 0) {
            return NextResponse.json(
                { error: "No quedan plazas disponibles en este vuelo" },
                { status: 400 }
            );
        }

        const siguienteId = misVuelos.length > 0 
            ? misVuelos[misVuelos.length - 1].idReserva + 1 
            : 1;
            
        const nuevaReserva = {
            idReserva: siguienteId,
            vueloId: vuelo.id,
            ...validacion.data,
            pasajeros: vuelo.numViajeros,
            precioTotal: vuelo.precio,
            fechaCompra: Date.now(),
        };


        misVuelos.push(nuevaReserva);
        vuelo.numViajeros -= vuelo.numViajeros;

        return NextResponse.json(nuevaReserva, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: "Error interno al procesar la compra" },
            { status: 500 }
        );
    }
}
import { NextResponse } from "next/server";
import { vuelos } from "@/app/lib/vuelos/data";
import { misVuelos } from "@/app/lib/misVuelos/data";
import { esquemaCompraVuelo } from "@/app/esquemaRegistro/esquemaCompraVuelo";

export async function GET(request) {
    const { searchParams } = request.nextUrl;
    const nombre = searchParams.get("nombre")?.toLowerCase() || "";
    const apellidos = searchParams.get("apellidos")?.toLowerCase() || "";
    const dni = searchParams.get("dni")?.toLowerCase() || "";

    if (!nombre || !apellidos || !dni) {
        return NextResponse.json([]);
    }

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

        const numViajeros = body.numViajeros;

        if (
            typeof numViajeros !== "number" ||
            !Number.isInteger(numViajeros) ||
            numViajeros < 1
        ) {
            return NextResponse.json(
                { error: "El número de viajeros debe ser un entero mayor que 0" },
                { status: 400 }
            );
        }

        const vuelo = vuelos.find((v) => v.id === body.vueloId);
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
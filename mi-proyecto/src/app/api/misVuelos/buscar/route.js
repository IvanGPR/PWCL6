import { NextResponse } from "next/server";
import { buscarReservas } from "@/app/lib/misVuelos/consultas";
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
        const reservasCompletas = buscarReservas(validacion.data);

        return NextResponse.json(reservasCompletas, {
            headers: {
                "Cache-Control": "no-store",
            },
        });

    } catch (error) {
        console.error("Error al buscar las reservas:", error);

        return NextResponse.json(
            { error: "Error interno al buscar las reservas" },
            { status: 500 }
        );
    }
}
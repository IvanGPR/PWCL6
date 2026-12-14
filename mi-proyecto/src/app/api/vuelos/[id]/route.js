import { NextResponse } from "next/server";
import { vuelos } from "@/app/lib/vuelos/data";
import { esquemaRespuestaVuelo } from "@/app/esquemaRegistro/esquemaVuelos";

export async function GET(request, { params }) {
    const { id } = await params;

    const vueloEncontrado = vuelos.find((v) => String(v.id) === String(id));

    if (!vueloEncontrado) {
        return NextResponse.json(
            { error: "Vuelo no encontrado" },
            { status: 404 }
        );
    }

    const validacion = esquemaRespuestaVuelo.safeParse(vueloEncontrado);
    if (!validacion.success) {
        return NextResponse.json(
            { error: "Datos del vuelo incorrectos" },
            { status: 500 }
        );
    }

    return NextResponse.json(validacion.data);
}
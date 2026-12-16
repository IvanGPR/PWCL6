import { NextResponse } from "next/server";
import { obtenerVueloPorId } from "@/app/lib/vuelos/consultas";

export async function GET(request, { params }) {
    try {
        const { id } = await params;
        const vuelo = obtenerVueloPorId(id);

        if (!vuelo) {
            return NextResponse.json(
                { error: "Vuelo no encontrado" },
                { status: 404 }
            );
        }

        return NextResponse.json(vuelo);
    } catch (error) {
        console.error("Error al consultar el vuelo:", error);

        return NextResponse.json(
            { error: "Datos del vuelo incorrectos" },
            { status: 500 }
        );
    }
}
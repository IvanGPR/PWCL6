import { NextResponse } from "next/server";
import { obtenerVuelos } from "@/app/lib/vuelos/consultas";

export async function GET(request) {
    try {
        const { searchParams } = request.nextUrl;

        const vuelos = obtenerVuelos({
            origen: searchParams.get("origen"),
            destino: searchParams.get("destino"),
            ida: searchParams.get("ida"),
            vuelta: searchParams.get("vuelta"),
            numViajeros: searchParams.get("numViajeros"),
        });

        return NextResponse.json(vuelos);
    } catch (error) {
        console.error("Error al consultar vuelos:", error);

        return NextResponse.json(
            { error: "Los datos de vuelos tienen un formato incorrecto" },
            { status: 500 }
        );
    }
}
import { NextResponse } from "next/server";
import { vuelos } from "@/app/lib/vuelos/data";
import { esquemaListaVuelos } from "@/app/esquemaRegistro/esquemaVuelos";

export async function GET(request) {
    const validacion = esquemaListaVuelos.safeParse(vuelos);
    if (!validacion.success) {
        console.error(validacion.error);
        return NextResponse.json(
            { error: "Los datos de vuelos tienen un formato incorrecto" },
            { status: 500 }
        );
    }

    const {searchParams} = request.nextUrl;
    const origen= searchParams.get("origen")?.toLowerCase() || "";
    const destino= searchParams.get("destino")?.toLowerCase() || "";
    const ida = searchParams.get("ida") || "";
    const vuelta = searchParams.get("vuelta") || "";
    const numViajeros = searchParams.get("numViajeros");

    const vuelosFiltrados = validacion.data.filter((vuelo)=>{
        const coincideOrigen = !origen || vuelo.origen.toLowerCase().includes(origen);
        const coincideDestino = !destino || vuelo.destino.toLowerCase().includes(destino);
        const coincideIda = !ida || vuelo.ida === ida;
        const coincideVuelta = !vuelta || vuelo.vuelta === vuelta;
        const coincideViajeros = !numViajeros || Number(numViajeros) <= Number(vuelo.numViajeros);

        return (
            coincideOrigen &&
            coincideDestino &&
            coincideIda &&
            coincideVuelta &&
            coincideViajeros
        );
    });

    return NextResponse.json(vuelosFiltrados);
}

import { vuelos } from "./data";
import {
    esquemaListaVuelos,
    esquemaRespuestaVuelo,
} from "@/app/esquemaRegistro/esquemaVuelos";

function texto(valor) {
    return typeof valor === "string" ? valor : "";
}

export function obtenerVuelos(filtros = {}) {
    const lista = esquemaListaVuelos.parse(vuelos);

    const origen = texto(filtros.origen).toLowerCase();
    const destino = texto(filtros.destino).toLowerCase();
    const ida = texto(filtros.ida);
    const vuelta = texto(filtros.vuelta);
    const numViajeros = texto(filtros.numViajeros);

    return lista.filter((vuelo) => {
        const coincideOrigen =
            !origen || vuelo.origen.toLowerCase().includes(origen);

        const coincideDestino =
            !destino || vuelo.destino.toLowerCase().includes(destino);

        const coincideIda =
            !ida || vuelo.ida === ida;

        const coincideVuelta =
            !vuelta || vuelo.vuelta === vuelta;

        const coincideViajeros =
            !numViajeros ||
            Number(numViajeros) <= vuelo.numViajeros;

        return (
            coincideOrigen &&
            coincideDestino &&
            coincideIda &&
            coincideVuelta &&
            coincideViajeros
        );
    });
}

export function obtenerVueloPorId(id) {
    const vuelo = vuelos.find(
        (vuelo) => String(vuelo.id) === String(id)
    );

    if (!vuelo) {
        return null;
    }

    return esquemaRespuestaVuelo.parse(vuelo);
}
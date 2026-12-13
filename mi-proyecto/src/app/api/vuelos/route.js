import { esquemaRespuestaVuelo, esquemaListaVuelos } from "@/app/esquemaRegistro/esquemaVuelos";

const BASE = import.meta.env.local.VITE_API_URL;

function validacionVuelos(json){
    const resultado = esquemaListaVuelos.safeParse(json);
    if(!resultado.success){
        console.error(resultado.error);
        throw new Error(
            "La API ha devuelto vuelos con datos incorrectos)"
        );
    }

    return resultado.data;
}

function validacionVuelo(json){
    const resultado = esquemaRespuestaVuelo.safeParse(json);
    if(!resultado.success){
        console.error(resultado.error);
        throw new Error(
            "La API ha devuelto el vuelo con datos incorrectos)"
        );
    }

    return resultado.data;
}


export async function obtenerVuelos() {

    const r = await fetch(`${BASE}/vuelos`);
    if (!r.ok) {
        throw new Error(`Error HTTP: ${r.status}`);
    }
    const json = await r.json();
    return validacionVuelos(json);
}


export async function obtenerVuelo(id) {

    const r = await fetch(`${BASE}/peliculas/${id}`);
    if (!r.ok) {
        throw new Error(`Error HTTP: ${r.status}`);
    }
    const json = await r.json();
    return validacionVuelo(json);
}


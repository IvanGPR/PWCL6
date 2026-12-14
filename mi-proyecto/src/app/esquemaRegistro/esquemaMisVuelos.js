import {z} from "zod";

export const esquemaMisVuelos = z.object({

    nombre:z.string()
        .min(1, "El nombre es obligatorio"),
    
    apellidos:z.string()
        .min(1, "Los apellidos son obligatorio"),
    
    dni:z.string()
        .min(9, "Falta caracteres")
        .max(9, "Sobran caracteres")
    })
import {z} from "zod";

export const esquemaVuelos = z.object({

    origen:z.string()
        .min(1, "El lugar de origen es obligatorio"),
    
    destino:z.string()
        .min(1, "El lugar de destino es obligatorio"),
    
    ida:z.iso.date("Introduce una fecha válida"),

    numViajeros:z.number({
        error: "Introduce una duración válida"
    })
        .int("El número de viajeros debe ser un número entero")
        .min(1, "El número de viajeros debe ser mayor que 0"),

    })
import {z} from "zod";

export const esquemaCompraVuelo = z.object({

    nombre:z.string()
        .min(1, "El nombre es obligatorio"),
    
    apellidos:z.string()
        .min(1, "Los apellidos son obligatorio"),
    
    dni:z.string()
        .min(9, "Falta caracteres")
        .max(9, "Sobran caracteres"),
    
    email:z.string()
        .min(1, "El email es obligatorio"),
    
    numeroCuenta:z.number({
        error: "Introduce un número de cuenta válido"
    })
        .int("El número de cuenta debe ser un número entero")
        .min(1, "El número de cuenta debe ser mayor que 0"),

    })
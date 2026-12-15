import { z } from "zod";

export const esquemaMisVuelos = z.object({
    nombre: z.string()
        .trim()
        .min(1, "El nombre es obligatorio"),

    apellidos: z.string()
        .trim()
        .min(1, "Los apellidos son obligatorios"),

    dni: z.string()
        .trim()
        .regex(
            /^\d{8}[A-Za-z]$/,
            "El DNI debe tener 8 números y una letra"
        ),
});
import { z } from "zod";

function obtenerFechaHoy() {
    const hoy = new Date();

    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    return `${año}-${mes}-${dia}`;
}


export const esquemaVuelo = z
    .object({
        origen: z.string()
            .min(1, "El lugar de origen es obligatorio"),

        destino: z.string()
            .min(1, "El lugar de destino es obligatorio"),

        ida: z.iso.date("Introduce una fecha de ida válida"),

        vuelta: z.union([
            z.iso.date("Introduce una fecha de vuelta válida"),
            z.literal("")
        ]),

        numViajeros: z.number({
            error: "Introduce un número de viajeros válido"
        })
            .int("El número de viajeros debe ser un número entero")
            .min(1, "El número de viajeros debe ser mayor que 0")
    })
    .refine(
        (datos) => datos.ida >= obtenerFechaHoy(),
        {
            message: "La fecha de ida no puede ser anterior a hoy",
            path: ["ida"],
        }
    )
    .refine(
        (datos) => !datos.vuelta || datos.vuelta >= datos.ida,
        {
            message: "La vuelta no puede ser anterior a la ida",
            path: ["vuelta"]
        }
    )
    .refine(
    (datos) => datos.origen.toLowerCase() !== datos.destino.toLowerCase(),
    {
        message: "El destino debe ser diferente al origen",
        path: ["destino"],
    }
);
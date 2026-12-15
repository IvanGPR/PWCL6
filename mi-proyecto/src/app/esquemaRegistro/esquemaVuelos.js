import { z } from "zod";

export const esquemaRespuestaVuelo = z.object({
    id: z.string()
        .min(1, "El identificador del vuelo es obligatorio"),

    origen: z.string()
        .min(1, "El origen es obligatorio"),

    destino: z.string()
        .min(1, "El destino es obligatorio"),

    ida: z.iso.date("La fecha de ida no es válida"),

    horaSalidaIda: z.string()
        .min(1, "La hora de salida de ida es obligatoria"),

    horaLlegadaIda: z.string()
        .min(1, "La hora de llegada de ida es obligatoria"),

    vuelta: z.union([
        z.iso.date("La fecha de vuelta no es válida"),
        z.literal("")
    ]),

    horaSalidaVuelta: z.string(),
    horaLlegadaVuelta: z.string(),

    numViajeros: z.number()
        .int("El número de plazas debe ser entero")
        .min(0, "El número de plazas no puede ser negativo"),

    conMaleta: z.boolean(),

    precio: z.number()
        .min(0, "El precio no puede ser negativo")
});

export const esquemaListaVuelos = z.array(esquemaRespuestaVuelo);
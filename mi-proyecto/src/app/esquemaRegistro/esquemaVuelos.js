import { z } from "zod";

import { esquemaVuelo } from "./esquemaVuelo";


export const esquemaRespuestaVuelo = esquemaVuelo.extend({
    id: z.string()
        .min(1, "Identificador de vuelo incorrecto")
});


export const esquemaListaVuelos = z.array(esquemaRespuestaVuelo);



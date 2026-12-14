import { vuelos } from "@/lib/data";
import { misVuelos } from "@/lib/misVuelos";

// Combinamos cada reserva con los detalles completos de su vuelo
const reservasCompletas = misVuelos.map((reserva) => {
    const infoVuelo = vuelos.find((v) => v.id === reserva.vueloId);

    return {
        ...reserva,
        vuelo: infoVuelo || null, // Aquí van origen, destino, horarios, numeroVuelo, etc.
    };
});
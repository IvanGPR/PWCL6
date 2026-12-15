export const vuelosIniciales = [
    {
        id: "IB3402",
        origen: "Madrid",
        destino: "París",
        ida: "2026-12-20",
        horaSalidaIda: "08:30",
        horaLlegadaIda: "10:35",
        vuelta: "2026-12-27",
        horaSalidaVuelta: "19:10",
        horaLlegadaVuelta: "21:15",
        numViajeros: 12,
        conMaleta: true,
        precio: 145
    },
    {
        id: "VY8014",
        origen: "Madrid",
        destino: "París",
        ida: "2026-12-20",
        horaSalidaIda: "15:15",
        horaLlegadaIda: "17:20",
        vuelta: "2026-12-27",
        horaSalidaVuelta: "11:40",
        horaLlegadaVuelta: "13:45",
        numViajeros: 2,
        conMaleta: false,
        precio: 89
    },
    {
        id: "UX1091",
        origen: "Barcelona",
        destino: "Roma",
        ida: "2026-12-22",
        horaSalidaIda: "11:00",
        horaLlegadaIda: "12:50",
        vuelta: "2026-12-29",
        horaSalidaVuelta: "16:30",
        horaLlegadaVuelta: "18:20",
        numViajeros: 8,
        conMaleta: true,
        precio: 120
    },
    {
        id: "FR5421",
        origen: "Barcelona",
        destino: "Londres",
        ida: "2026-12-23",
        horaSalidaIda: "19:40",
        horaLlegadaIda: "21:10",
        vuelta: "",
        horaSalidaVuelta: "",
        horaLlegadaVuelta: "",
        numViajeros: 5,
        conMaleta: false,
        precio: 54
    },
    {
        id: "IB0512",
        origen: "Valencia",
        destino: "Madrid",
        ida: "2026-12-21",
        horaSalidaIda: "07:15",
        horaLlegadaIda: "08:15",
        vuelta: "2026-12-24",
        horaSalidaVuelta: "20:00",
        horaLlegadaVuelta: "21:00",
        numViajeros: 20,
        conMaleta: true,
        precio: 95
    },
    {
        id: "RY2290",
        origen: "Sevilla",
        destino: "Milán",
        ida: "2026-12-26",
        horaSalidaIda: "13:25",
        horaLlegadaIda: "15:55",
        vuelta: "2027-01-02",
        horaSalidaVuelta: "17:10",
        horaLlegadaVuelta: "19:40",
        numViajeros: 1,
        conMaleta: false,
        precio: 78
    }
];

// Si todavia no existe el array en memoria, lo inicializamos
// Si ya existe, conservamos las reservas que se hayan añadido
export const vuelos = (globalThis.vuelos ??= vuelosIniciales);
const reservasIniciales = [
    {
        idReserva: 101,
        vueloId: "IB3402",
        nombre: "Laura",
        apellidos: "García Pérez",
        dni: "12345678A",
        numCuenta: "5435346495",
        email: "laura@email.com",
        pasajeros: 2,
        precioTotal: 290,
        fechaCompra: "2026-12-14",
    },
];

// Si todavia no existe el array en memoria, lo inicializamos
// Si ya existe, conservamos las reservas que se hayan añadido
export const misVuelos = (globalThis.misVuelos ??= reservasIniciales);
import { describe, it, expect, beforeEach } from "vitest";
import { esquemaMisVuelos } from "./esquemaMisVuelos.js";

describe("Validación de los datos para buscar reservas", () => {
    let datos;

    beforeEach(() => {
        datos = {
            nombre: "Laura",
            apellidos: "García Pérez",
            dni: "12345678A",
        };
    });

    it("acepta un nombre, apellidos y DNI válidos", () => {
        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(true);
        expect(resultado.data).toEqual(datos);
    });

    it("elimina los espacios al principio y al final", () => {
        datos.nombre = "  Laura  ";
        datos.apellidos = "  García Pérez  ";
        datos.dni = "  12345678A  ";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(true);
        expect(resultado.data).toEqual({
            nombre: "Laura",
            apellidos: "García Pérez",
            dni: "12345678A",
        });
    });

    it("acepta el DNI con la letra en minúscula", () => {
        datos.dni = "12345678a";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(true);
        expect(resultado.data.dni).toBe("12345678a");
    });

    it("rechaza un nombre vacío", () => {
        datos.nombre = "";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza unos apellidos que solo contienen espacios", () => {
        datos.apellidos = "   ";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza un DNI vacío", () => {
        datos.dni = "";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza un DNI con siete números y una letra", () => {
        datos.dni = "1234567A";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza un DNI con nueve números y una letra", () => {
        datos.dni = "123456789A";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza un DNI sin letra final", () => {
        datos.dni = "12345678";

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });

    it("rechaza un DNI con valor null", () => {
        datos.dni = null;

        const resultado = esquemaMisVuelos.safeParse(datos);

        expect(resultado.success).toBe(false);
    });
});
import { notFound } from "next/navigation";

import FormularioCompra from "../../components/formularioCompra";
import ResumenVuelo from "../../components/resumenVuelo";

export default async function DetalleVueloPage({ params, searchParams }) {
    const { id } = await params;
    const filtros = await searchParams;

    const numViajeros = Number(filtros.numViajeros) || 1;

    const res = await fetch(`http://localhost:3000/api/vuelos/${id}`, {
        cache: "no-store",
    });

    if (res.status === 404) {
        notFound();
    }

    if (!res.ok) {
        throw new Error("No se ha podido obtener el vuelo");
    }

    const vuelo = await res.json();

    return (
        <main>
            <h1>Reserva del vuelo {vuelo.id}</h1>

            <ResumenVuelo vuelo={vuelo} />

            <hr />

            <section className="seccion-compra">
                <h2>Datos del comprador</h2>

                <FormularioCompra
                    vuelo={vuelo}
                    numViajeros={numViajeros}
                />
            </section>
        </main>
    );
}
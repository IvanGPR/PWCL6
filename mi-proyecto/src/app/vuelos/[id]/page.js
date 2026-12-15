import { notFound } from "next/navigation";

import FormularioCompra from "../../components/formularioCompra";
import ResumenVuelo from "../../components/resumenVuelo";

    const baseUrl = process.env.APP_URL || "http://localhost:3000";

export default async function DetalleVueloPage({ params, searchParams }) {
    const { id } = await params;
    const filtros = await searchParams;

    const numViajeros = Number(filtros.numViajeros) || 1;

    const res = await fetch(
        `${baseUrl}/api/vuelos/${id}`,
        {
            cache: "no-store",
        }
    );

    if (res.status === 404) {
        notFound();
    }

    if (!res.ok) {
        throw new Error("No se ha podido obtener el vuelo");
    }

    const vuelo = await res.json();

    return (
         <main className="page-container inner-page">
            <p className="eyebrow">
                YA CASI ESTÁS EN CAMINO
            </p>

            <h1>
                Reserva de tu <em>vuelo</em>
            </h1>

            <p className="page-intro">
                Revisa los detalles del vuelo {vuelo.id} antes de comprar.
            </p>

            <ResumenVuelo vuelo={vuelo} />

            <section className="seccion-compra">
                <h2>
                    Datos del comprador
                </h2>

                <FormularioCompra
                    vuelo={vuelo}
                    numViajeros={numViajeros}
                />
            </section>
        </main>
    );
}
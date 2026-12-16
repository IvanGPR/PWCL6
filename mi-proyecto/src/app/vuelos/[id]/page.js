import { notFound } from "next/navigation";

import FormularioCompra from "../../components/formularioCompra";
import ResumenVuelo from "../../components/resumenVuelo";
import { obtenerVueloPorId } from "@/app/lib/vuelos/consultas";

export default async function DetalleVueloPage({params,searchParams}) {
    const { id } = await params;
    const filtros = await searchParams;

    const cantidad = Number(filtros.numViajeros);

    const numViajeros =
        Number.isInteger(cantidad) && cantidad > 0
            ? cantidad
            : 1;

    const vuelo = obtenerVueloPorId(id);

    if (!vuelo) {
        notFound();
    }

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

export async function generateMetadata({ params }) {
    const { id } = await params;
    const vuelo = obtenerVueloPorId(id);

    if (!vuelo) {
        notFound();
    }

    return {
        title: `${vuelo.origen} → ${vuelo.destino} · ${vuelo.id}`,
        description:
            `Consulta el vuelo de ${vuelo.origen} a ` +
            `${vuelo.destino}, con salida el ${vuelo.ida}.`,
    };
}
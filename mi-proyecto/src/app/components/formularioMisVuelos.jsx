"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Nombre from "./apartadosFormularioCompra/nombre";
import Apellidos from "./apartadosFormularioCompra/apellidos";
import Dni from "./apartadosFormularioCompra/dni";

import { esquemaMisVuelos } from "../esquemaRegistro/esquemaMisVuelos";
import Boton from "./boton";

export default function FormularioBuscarMisVuelos({ onBuscar, buscando }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(esquemaMisVuelos),
        defaultValues: {
            nombre: "",
            apellidos: "",
            dni: "",
        },
    });

    function onSubmit(data) {
        onBuscar(data);
    }

    return (
        <section className="formularioVuelos">
            <h2>Busca tus vuelos reservados</h2>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Nombre register={register} errors={errors} />

                <Apellidos register={register} errors={errors} />

                <Dni register={register} errors={errors} />

                {buscando ? (
                    <p>Buscando reservas...</p>
                ) : (
                    <Boton type="submit" texto="BUSCAR VUELO" />
                )}
            </form>
        </section>
    );
}
"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import Nombre from "./apartadosFormularioCompra/nombre";
import Apellidos from "./apartadosFormularioCompra/apellidos";
import Dni from "./apartadosFormularioCompra/dni";

import { esquemaMisVuelos } from "../esquemaRegistro/esquemaMisVuelos";
import Boton from "./boton";


export default function FFormularioBuscarMisVuelos(){
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(esquemaMisVuelos),
        defaultValues: {
            nombre: "",
            apellidos: "",
            dni: "",
        }
    });

    function onSubmit(data) {
        const params = new URLSearchParams();

        if (data.nombre) params.set("nombre", data.nombre);
        if (data.apellidos) params.set("apellidos", data.apellidos);
        if (data.dni) params.set("dni", data.dni);

        router.push(`/vuelos?${params.toString()}`);
    }

    return (
        <section className="formularioVuelos">

            <h2>Busca tus vuelos reservados</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Nombre register={register} errors={errors}></Nombre>
                <Apellidos register={register} errors={errors}></Apellidos>
                <Dni register={register} errors={errors}></Dni>

                <Boton type="submit" texto="BUSCAR VUELO" />
            </form>
        </section>


    )
}
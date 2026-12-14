"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import Nombre from "./apartadosFormularioCompra/nombre";
import Apellidos from "./apartadosFormularioCompra/apellidos";
import Dni from "./apartadosFormularioCompra/dni";
import Email from "./apartadosFormularioCompra/email";
import NumCuenta from "./apartadosFormularioCompra/numeroCuenta";

import { esquemaCompraVuelo } from "../esquemaRegistro/esquemaCompraVuelo";

import Boton from "./boton";


export default function FormularioCompra(){
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(esquemaCompraVuelo),
        defaultValues: {
            nombre: "",
            apellidos: "",
            dni: "",
            email: "",
            numCuenta: ""
        }
    });

    function onSubmit(data) {
        const params = new URLSearchParams();

        if (data.nombre) params.set("nombre", data.nombre);
        if (data.apellidos) params.set("apellidos", data.apellidos);
        if (data.dni) params.set("dni", data.dni);
        if (data.email) params.set("email", data.email);
        if (data.numCuenta) params.set("numeroCuenta", data.numCuenta);

        router.push(`/vuelos?${params.toString()}`);
    }

    return (
        <section className="formularioVuelos">

            <h2>Completa la informacion para realizar la compra</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Nombre register={register} errors={errors}></Nombre>
                <Apellidos register={register} errors={errors}></Apellidos>
                <Dni register={register} errors={errors}></Dni>
                <Email register={register} errors={errors}></Email>
                <NumCuenta register={register} errors={errors}></NumCuenta>

                <Boton type="submit" texto="COMPLETAR COMPRA" />
            </form>
        </section>


    )
}
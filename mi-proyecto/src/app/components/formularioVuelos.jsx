"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
//import {useMutation,useQueryClient} from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import Origen from "./apartadosFormularioVuelos/origen";
import Destino from "./apartadosFormularioVuelos/destino";
import Ida from "./apartadosFormularioVuelos/ida";
import Vuelta from "./apartadosFormularioVuelos/vuelta";
import NumViajeros from "./apartadosFormularioVuelos/numViajeros";
import { esquemaVuelo } from "../esquemaRegistro/esquemaVuelo";

import Boton from "./boton";

//import { obtenerVuelos} from "../api/vuelos/route";

export default function FormularioVuelos(){
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(esquemaVuelo),
        defaultValues: {
            origen: "",
            destino: "",
            ida: "",
            vuelta: "",
            numViajeros: ""
        }
    });

    function onSubmit(data) {
        const params = new URLSearchParams();

        if (data.origen) params.set("origen", data.origen);
        if (data.destino) params.set("destino", data.destino);
        if (data.ida) params.set("ida", data.ida);
        if (data.vuelta) params.set("vuelta", data.vuelta);
        if (data.numViajeros) params.set("numViajeros", String(data.numViajeros));

        router.push(`/vuelos?${params.toString()}`);
    }

    return (
        <section className="formularioVuelos">

            <h2>Vuelos Baratos de Sueña Volando</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Origen register={register} errors={errors}></Origen>
                <Destino register={register} errors={errors}></Destino>
                <Ida register={register} errors={errors}></Ida>
                <Vuelta register={register} errors={errors}></Vuelta>
                <NumViajeros register={register} errors={errors}></NumViajeros>

                <Boton type="submit" texto="BUSCAR VUELO" />
            </form>
        </section>


    )
}
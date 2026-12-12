"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {useMutation,useQueryClient} from "@tanstack/react-query";

import Origen from "./apartadosFormularioVuelos/origen";
import Destino from "./apartadosFormularioVuelos/destino";
import Ida from "./apartadosFormularioVuelos/ida";
import Vuelta from "./apartadosFormularioVuelos/vuelta";
import { esquemaVuelos } from "../esquemaRegistro/esquemaVuelos";

//import { buscarVuelo} from "../api/vuelos/route";

export default function FormularioVuelos(){
    
    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: {errors}
    } = useForm({
        resolver: zodResolver(esquemaVuelos),
        defaultValues: {
            origen: "",
            destino: "",
            ida: "",
            vuelta: "",
            numViajeros: ""
        }
    });

    const queryClient = useQueryClient();
    const mutacion = useMutation({

        mutationFn: obtenerVuelo,
        onSuccess: () => {
            reset();
            queryClient.invalidateQueries({
                queryKey: ["vuelos"]
            });
        }
    });

    function onSubmit(data) {
        mutacion.mutate(data);
    }

    return (
        <section className="formularioVuelos">

            <h2>Vuelos Baratos de Sueña Volando</h2>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>

                <Origen register={register} errors={errors}></Origen>
                <Destino register={register} errors={errors}></Destino>
                <Ida register={register} errors={errors}></Ida>
                <Vuelta register={register} errors={errors}></Vuelta>
                <numViajeros register={register} errors={errors}></numViajeros>

                <button type="submit" disabled={mutacion.isPending}>
                    {mutacion.isPending ? "Buscando..." : "BUSCANDO VUELO"}
                </button>

                {mutacion.isError && (
                    <p role="alert" className="error">
                        {mutacion.error.message}
                    </p>
                )}

                {mutacion.isSuccess && (
                    <p role="status" className="ok">
                        Vuelos buscados correctamente.
                    </p>
                )}
            </form>
        </section>


    )
}
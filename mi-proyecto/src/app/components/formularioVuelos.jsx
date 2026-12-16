"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import Origen from "./apartadosFormularioVuelos/origen";
import Destino from "./apartadosFormularioVuelos/destino";
import Ida from "./apartadosFormularioVuelos/ida";
import Vuelta from "./apartadosFormularioVuelos/vuelta";
import NumViajeros from "./apartadosFormularioVuelos/numViajeros";
import { esquemaVuelo } from "../esquemaRegistro/esquemaVuelo";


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
       <section className="formularioVuelos search-form">
            <div className="form-heading">
                <div>
                    <p className="eyebrow">
                        TU VIAJE COMIENZA AQUÍ
                    </p>

                    <h2>
                        ¿A dónde quieres volar?
                    </h2>
                </div>

                <span className="form-badge">
                    Encuentra tu vuelo
                </span>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate >
                <div className="field">
                    <Origen register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Destino register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Ida register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Vuelta register={register} errors={errors}/>
                </div>

                <div className="field">
                    <NumViajeros register={register} errors={errors}/>
                </div>

                <div className="search-submit">
                    <button type="submit">
                        Buscar vuelos
                    </button>
                </div>
            </form>
        </section>
    )
}
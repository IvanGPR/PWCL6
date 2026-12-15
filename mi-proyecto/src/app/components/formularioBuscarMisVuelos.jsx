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
        <section className="formularioVuelos form-panel">
            <h2>
                Busca tus vuelos reservados
            </h2>

            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <div className="field">
                    <Nombre
                        register={register}
                        errors={errors}
                    />
                </div>

                <div className="field">
                    <Apellidos
                        register={register}
                        errors={errors}
                    />
                </div>

                <div className="field">
                    <Dni
                        register={register}
                        errors={errors}
                    />
                </div>

                {buscando ? (
                    <p>
                        Buscando reservas...
                    </p>
                ) : (
                    <Boton
                        type="submit"
                        texto="BUSCAR MIS VUELOS"
                    />
                )}
            </form>
        </section>
    );
}
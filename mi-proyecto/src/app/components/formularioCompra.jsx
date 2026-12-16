"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import Nombre from "./apartadosFormularioCompra/nombre";
import Apellidos from "./apartadosFormularioCompra/apellidos";
import Dni from "./apartadosFormularioCompra/dni";
import Email from "./apartadosFormularioCompra/email";
import NumCuenta from "./apartadosFormularioCompra/numeroCuenta";

import { esquemaCompraVuelo } from "../esquemaRegistro/esquemaCompraVuelo";

export default function FormularioCompra({ vuelo, numViajeros }) {
    const router = useRouter();

    const [errorCompra, setErrorCompra] = useState("");
    const [comprando, setComprando] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(esquemaCompraVuelo),
        defaultValues: {
            nombre: "",
            apellidos: "",
            dni: "",
            email: "",
            numCuenta: "",
        },
    });

    async function onSubmit(data) {
        setErrorCompra("");
        setComprando(true);

        try {
            const respuesta = await fetch("/api/misVuelos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...data,
                    vueloId: vuelo.id,
                    numViajeros,
                }),
            });

            const resultado = await respuesta.json();

            if (!respuesta.ok) {
                setErrorCompra(
                    resultado.error || "No se ha podido realizar la reserva"
                );
                return;
            }

            router.push("/misVuelos");
        } catch (error) {
            setErrorCompra("No se ha podido conectar con el servidor");
        } finally {
            setComprando(false);
        }
    }

    return (
               <section className="formularioVuelos form-panel">
            <h2>
                Completa la información para realizar la compra
            </h2>

            <p>
                <strong>Número de viajeros:</strong>{" "}
                {numViajeros}
            </p>

            <p>
                <strong>Precio total:</strong>{" "}
                {vuelo.precio * numViajeros} €
            </p>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="field">
                    <Nombre register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Apellidos register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Dni register={register} errors={errors}/>
                </div>

                <div className="field">
                    <Email register={register} errors={errors}/>
                </div>

                <div className="field">
                    <NumCuenta register={register} errors={errors}/>
                </div>

                {errorCompra && (
                    <p role="alert"> {errorCompra}</p>
                )}

                {comprando ? (
                    <p> Procesando reserva...</p>
                ) : (
                    <button type="submit">
                        COMPLETAR COMPRA
                    </button>
                )}
            </form>
        </section>
    );
}
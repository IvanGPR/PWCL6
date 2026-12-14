export default function Nombre({ register, errors }) {

    return (
        <>
            <label htmlFor="nombre"> Nombre </label>

            <input
                id="nombre"
                type="text"
                placeholder="¿Cuál es tu nombre?"
                {...register("nombre")}
                aria-invalid={!!errors.nombre}
                aria-describedby={
                    errors.nombre ? "error-nombre" : undefined
                }
            />

            {errors.nombre && (
                <span id="error-nombre" role="alert">
                    {errors.nombre.message}
                </span>
            )}
        </>
    );
}
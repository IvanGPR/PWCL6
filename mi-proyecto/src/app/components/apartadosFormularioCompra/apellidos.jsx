export default function Apellidos({ register, errors }) {

    return (
        <>
            <label htmlFor="apellidos"> Apellidos </label>

            <input
                id="apellidos"
                type="text"
                placeholder="¿Cuáles son tus apellidos?"
                {...register("apellidos")}
                aria-invalid={!!errors.apellidos}
                aria-describedby={
                    errors.apellidos ? "error-apellidos" : undefined
                }
            />

            {errors.apellidos && (
                <span id="error-apellidos" role="alert">
                    {errors.apellidos.message}
                </span>
            )}
        </>
    );
}
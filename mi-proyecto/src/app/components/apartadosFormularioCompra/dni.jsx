export default function Dni({ register, errors }) {

    return (
        <>
            <label htmlFor="dni"> DNI </label>

            <input
                id="dni"
                type="text"
                placeholder="¿Cuál es tu DNI?"
                {...register("dni")}
                aria-invalid={!!errors.dni}
                aria-describedby={
                    errors.dni ? "error-dni" : undefined
                }
            />

            {errors.dni && (
                <span id="error-dni" role="alert">
                    {errors.dni.message}
                </span>
            )}
        </>
    );
}
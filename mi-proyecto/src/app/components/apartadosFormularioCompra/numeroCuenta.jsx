export default function NumCuenta({ register, errors }) {

    return (
        <>
            <label htmlFor="numCuenta"> Número de Cuenta </label>

            <input
                id="numCuenta"
                type="numerical"
                placeholder="¿Cuál es tu número de cuenta?"
                min={1}
                {...register("numCuenta")}
                aria-invalid={!!errors.numCuenta}
                aria-describedby={
                    errors.numCuenta ? "error-numCuenta" : undefined
                }
            />

            {errors.numCuenta && (
                <span id="error-numCuenta" role="alert">
                    {errors.numCuenta.message}
                </span>
            )}
        </>
    );
}
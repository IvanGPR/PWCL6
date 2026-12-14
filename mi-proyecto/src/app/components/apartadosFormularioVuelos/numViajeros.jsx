export default function NumViajeros({ register, errors }) {

    return (
        <>
            <label htmlFor="numViajeros"> Numero de Viajeros </label>

            <input
                id="numViajeros"
                type="numerical"
                placeholder="¿Cuántos viajan?"
                min={1}
                {...register("numViajeros")}
                aria-invalid={!!errors.numViajeros}
                aria-describedby={
                    errors.numViajeros ? "error-numViajeros" : undefined
                }
            />

            {errors.numViajeros && (
                <span id="error-numViajeros" role="alert">
                    {errors.numViajeros.message}
                </span>
            )}
        </>
    );
}
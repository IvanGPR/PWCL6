export default function NumViajeros({ register, errors }) {
    return (
        <>
            <label htmlFor="numViajeros">Número de viajeros</label>

            <input
                id="numViajeros"
                type="number"
                placeholder="¿Cuántos viajan?"
                min={1}
                {...register("numViajeros", { valueAsNumber: true })}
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
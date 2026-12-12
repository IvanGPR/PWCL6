export default function Vuelta({ register, errors }) {

    return (
        <>
            <label htmlFor="vuelta"> Vuelta </label>

            <input
                id="vuelta"
                type="date"
                placeholder="Fecha"
                {...register("vuelta")}
                aria-invalid={!!errors.vuelta}
                aria-describedby={
                    errors.vuelta ? "error-vuelta" : undefined
                }
            />

            {errors.vuelta && (
                <span id="error-vuelta" role="alert">
                    {errors.vuelta.message}
                </span>
            )}
        </>
    );
}
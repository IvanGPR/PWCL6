export default function Ida({ register, errors }) {
    return (
        <>
            <label htmlFor="ida"> Ida </label>

            <input
                id="ida"
                type="date"
                placeholder="Fecha"
                {...register("ida")}
                aria-invalid={!!errors.ida}
                aria-describedby={
                    errors.ida ? "error-ida" : undefined
                }
            />

            {errors.ida && (
                <span id="error-ida" role="alert">
                    {errors.ida.message}
                </span>
            )}
        </>
    );
}
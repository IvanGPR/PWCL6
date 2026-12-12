export default function Origen({ register, errors }) {

    return (
        <>
            <label htmlFor="origen"> Origen </label>

            <input
                id="origen"
                type="text"
                placeholder="¿Desde dondé sales?"
                {...register("origen")}
                aria-invalid={!!errors.origen}
                aria-describedby={
                    errors.origen ? "error-origen" : undefined
                }
            />

            {errors.origen && (
                <span id="error-origen" role="alert">
                    {errors.origen.message}
                </span>
            )}
        </>
    );
}
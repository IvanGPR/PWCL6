export default function Destino({ register, errors }) {

    return (
        <>
            <label htmlFor="destino"> Destino </label>

            <input
                id="destino"
                type="text"
                placeholder="¿A dónde vas?"
                {...register("destino")}
                aria-invalid={!!errors.destino}
                aria-describedby={
                    errors.destino ? "error-destino" : undefined
                }
            />

            {errors.destino && (
                <span id="error-destino" role="alert">
                    {errors.destino.message}
                </span>
            )}
        </>
    );
}
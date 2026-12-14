export default function Email({ register, errors }) {

    return (
        <>
            <label htmlFor="email"> Email </label>

            <input
                id="email"
                type="text"
                placeholder="¿Cuál es tu email?"
                {...register("email")}
                aria-invalid={!!errors.email}
                aria-describedby={
                    errors.email ? "error-email" : undefined
                }
            />

            {errors.email && (
                <span id="error-email" role="alert">
                    {errors.email.message}
                </span>
            )}
        </>
    );
}
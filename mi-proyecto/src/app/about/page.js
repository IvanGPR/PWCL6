import Link from "next/link";

export const metadata = {
    title: "About Us",
};

export default function About() {
    return (
        <main className="page-container about-page">
            <p className="about-eyebrow">
                CONOCE NUESTRA HISTORIA
            </p>

            <h1>
                About Us
            </h1>

            <div className="about-divider"></div>

            <section className="about-content">
                <h2>
                    Un sueño que empezó a volar
                </h2>

                <p>
                    Sueña Volando nació en 2018 de una idea compartida por
                    tres amigos apasionados por viajar. Después de recorrer
                    distintos países, se dieron cuenta de que organizar un
                    viaje podía ser más complicado de lo necesario.
                </p>

                <p>
                    Decidieron crear una compañía que ayudase a las personas
                    a encontrar vuelos de forma sencilla y a comenzar cada
                    aventura con la misma ilusión que sentían ellos al
                    descubrir un lugar nuevo.
                </p>

                <p>
                    Lo que comenzó como un pequeño proyecto se convirtió
                    poco a poco en Sueña Volando: una compañía que conecta
                    personas, ciudades e historias.
                </p>

                <p>
                    Hoy seguimos trabajando con el mismo propósito:
                    acercarte a esos destinos que siempre has soñado
                    conocer y acompañarte desde el primer paso de tu viaje.
                </p>

                <div className="about-highlight">
                    Cada viaje comienza con un sueño. Nosotros te ayudamos
                    a hacerlo realidad.
                </div>

                <Link
                    href="/vuelos"
                    className="button-link about-button"
                >
                    Descubre nuestros vuelos
                </Link>
            </section>
        </main>
    );
}
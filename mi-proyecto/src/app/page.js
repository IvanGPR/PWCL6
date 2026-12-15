import FormularioVuelos from "./components/formularioVuelos";

export const metadata = {
    title: "Inicio",
};

export default function Home() {
    return (
        <main className="home-page">
            <section className="home-content">
                <p className="home-subtitle">
                    TU PRÓXIMA AVENTURA COMIENZA AQUÍ
                </p>

                <h1 className="home-title">
                    Sueña Volando
                </h1>

                <p className="home-description">
                    Encuentra tu próximo destino y comienza a planear tu viaje.
                </p>

                <div className="home-search">
                    <FormularioVuelos />
                </div>
            </section>
        </main>
    );
}
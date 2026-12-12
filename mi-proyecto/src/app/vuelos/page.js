import FormularioVuelos from '../components/formularioVuelos'

export const metadata = { title: "Vuelos" };

export default function Visitas() {
    return (
        <main>
            <h1>Vuelos disponibles</h1>
            <FormularioVuelos />
        </main>
    );
}

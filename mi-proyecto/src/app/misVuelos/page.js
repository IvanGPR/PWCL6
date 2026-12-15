import BuscadorMisVuelos from "../components/buscadorMisVuelos";

export const metadata = { title: "Mis Vuelos" };

export default function MisVuelosPage() {
    return (
        <main>
            <h1>Mis vuelos reservados</h1>

            <BuscadorMisVuelos />
        </main>
    );
}
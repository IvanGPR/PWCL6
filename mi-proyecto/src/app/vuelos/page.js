import FormularioVuelos from '../components/formularioVuelos'
import Boton from '../components/boton'

export const metadata = { title: "Vuelos" };

export default function Visitas() {
    return (
        <main>
            <h1>Vuelos disponibles</h1>
            <FormularioVuelos />
            <p>
                <strong>Ida ({vuelo.ida}):</strong> {vuelo.horaSalidaIda} - {vuelo.horaLlegadaIda}
            </p>

            {vuelo.vuelta && (
                <p>
                    <strong>Vuelta ({vuelo.vuelta}):</strong> {vuelo.horaSalidaVuelta} - {vuelo.horaLlegadaVuelta}
                </p>
            )}

        </main>
    );
}

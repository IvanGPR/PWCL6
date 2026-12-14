import FormularioVuelos from "./components/formularioVuelos";

export const metadata = { title: "Sueña Volando" };

export default function Home() {
  return (
    <div className="flex flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 items-center justify-center">
        <a>Inicio</a>
        <FormularioVuelos />
      </main>
    </div>
  );
}
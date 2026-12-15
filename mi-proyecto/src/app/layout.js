import Link from "next/link";

import BarraNavegador from "./components/barraNavegador";

import "./globals.css";

export const metadata = {
    title: {
        default: "Sueña Volando",
        template: "%s | Sueña Volando",
    },
    description: "Encuentra tu próximo destino con Sueña Volando.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body>
                <BarraNavegador />

                <div className="site-content">
                    {children}
                </div>

                <footer className="site-footer">
                    <div className="footer-inner">
                        <Link href="/" className="footer-brand">
                            ✳
                            <span>
                                sueña<span>volando</span>
                            </span>
                        </Link>

                        <p>
                            Tu próximo viaje empieza aquí.
                        </p>

                        <span>
                            Hecho para descubrir nuevos lugares
                        </span>
                    </div>
                </footer>
            </body>
        </html>
    );
}
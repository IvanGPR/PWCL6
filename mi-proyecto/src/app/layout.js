import BarraNavegador from './components/barraNavegador'
import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body style={{ display: 'flex', minHeight: '100vh', margin: 0 }}>
        <BarraNavegador />
        <main style={{ flex: 1 }}>
          {children}
        </main>
      </body>
    </html>
  )
}
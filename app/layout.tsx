import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiApp",
  description: "Aplicación con layout base",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen">
        <header className="bg-gray-800 text-white">
          <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="text-lg font-bold">MiApp</div>
            <ul className="flex space-x-4">
              <li>
                <a href="/">Inicio</a>
              </li>
              <li>
                <a href="/about">Acerca</a>
              </li>
              <li>
                <a href="/dashboard">Dashboard</a>
              </li>
            </ul>
          </nav>
        </header>

        <main className="flex-grow container mx-auto px-4 py-6">
          {children}
        </main>

        <footer className="bg-gray-900 text-gray-300 mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Columna 1 */}
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">MiApp</h2>
              <p className="text-sm">
                Una aplicación moderna creada con Next.js. Aprende, explora y
                construye interfaces rápidas y accesibles.
              </p>
            </div>

            {/* Columna 2 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Enlaces rápidos
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/" className="hover:text-white transition">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-white transition">
                    Acerca
                  </a>
                </li>
                <li>
                  <a href="/dashboard" className="hover:text-white transition">
                    Dashboard
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 3 */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">
                Contacto
              </h3>
              <p className="text-sm">Email: contacto@miapp.com</p>
              <p className="text-sm">Tel: +57 300 123 4567</p>
              <div className="flex space-x-4 mt-3">
                <a
                  href="#"
                  aria-label="Twitter"
                  className="hover:text-white transition"
                >
                  🐦
                </a>
                <a
                  href="#"
                  aria-label="GitHub"
                  className="hover:text-white transition"
                >
                  💻
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="hover:text-white transition"
                >
                  📸
                </a>
              </div>
            </div>
          </div>

          {/* Línea inferior */}
          <div className="border-t border-gray-700 text-center text-sm text-gray-400 py-4">
            © {new Date().getFullYear()} MiApp — Todos los derechos reservados.
          </div>
        </footer>
      </body>
    </html>
  );
}

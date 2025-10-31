import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <section className="relative h-[500px] rounded-xl overflow-hidden mb-16">
          <Image
            src="/eco-banner.jpg"
            alt="Productos eco-amigables"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-5xl font-bold mb-4">Compra Consciente</h1>
              <p className="text-xl mb-8">Productos que cuidan el planeta y tu estilo de vida</p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full transition-colors">
                Explorar Productos
              </button>
            </div>
          </div>
        </section>

        {/* Categorías destacadas */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Categorías Eco</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <span className="text-4xl mb-4 block">🌿</span>
              <h3 className="text-xl font-semibold mb-2">Hogar Sustentable</h3>
              <p className="text-gray-600">Productos biodegradables para tu hogar</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <span className="text-4xl mb-4 block">♻️</span>
              <h3 className="text-xl font-semibold mb-2">Cero Residuos</h3>
              <p className="text-gray-600">Alternativas reutilizables</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <span className="text-4xl mb-4 block">👕</span>
              <h3 className="text-xl font-semibold mb-2">Moda Sostenible</h3>
              <p className="text-gray-600">Ropa eco-friendly y ética</p>
            </div>
          </div>
        </section>

        {/* Productos Destacados */}
        <section>
          <h2 className="text-3xl font-semibold mb-8 text-gray-800">Productos Destacados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Producto 1 */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <Image
                  src="/product1.jpg"
                  alt="Botella reutilizable"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">Botella Reutilizable</h3>
                <p className="text-gray-600 mb-2">Acero inoxidable, libre de BPA</p>
                <div className="flex justify-between items-center">
                  <span className="text-green-600 font-semibold">$24.99</span>
                  <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
                    Agregar
                  </button>
                </div>
              </div>
            </div>
            {/* Fin Producto 1 */}
          </div>
        </section>
      </main>
    </div>
  );
}

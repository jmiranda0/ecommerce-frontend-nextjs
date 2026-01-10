
import AddToCartButton from "@/components/AddToCartButton";
import CartCounter from "@/components/CartCounter";
import Image from "next/image";
import Link from 'next/link'

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
  category?: string;
}
// --- FUNCIÓN PARA PEDIR DATOS A LARAVEL ---
async function getProducts() {
  // Cambia localhost por 127.0.0.1 si te da problemas
  const apiUrl = 'http://127.0.0.1:8000/api/products';
  
  try {
    const res = await fetch(apiUrl, { cache: 'no-store' });
    if (!res.ok) throw new Error('Error API');
    const json = await res.json();
    console.log(json.data);
    return json.data || [];
  } catch (error) {
    console.error(error);
    return []; // Si falla, devolvemos array vacío para no romper la web
  }
}

// --- PÁGINA PRINCIPAL (SERVER COMPONENT) ---
export default async function Home() {
  const products: Product[] = await getProducts();

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
     
      {/* 1. NAVBAR (Barra de Navegación) */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold tracking-tighter">
            MI<span className="text-teal-600">TIENDA</span>
          </div>

          {/* Enlaces Desktop */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-black transition">Novedades</a>
            <a href="#" className="hover:text-black transition">Hombre</a>
            <a href="#" className="hover:text-black transition">Mujer</a>
            <a href="#" className="hover:text-black transition text-red-500">Rebajas</a>
          </div>

          {/* Iconos Derecha */}
          <div className="flex items-center space-x-5">
            <button className="text-gray-500 hover:text-black">
              <span className="sr-only">Buscar</span>
              🔍
            </button>
            <button className="text-gray-500 hover:text-black relative">
              <Link href="/cart"> {/* Aprovechamos para hacerlo clickeable hacia el carrito */}
                <span className="sr-only">Carrito</span>
                🛒
                <CartCounter />
              </Link>
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION (Banner) */}
      <section className="relative pt-32 pb-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-teal-600 font-bold tracking-widest text-xs uppercase mb-4 block">
            Colección Verano 2026
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gray-900">
            Estilo que define <br /> tu esencia.
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-10">
            Descubre las últimas tendencias con materiales sostenibles y diseños exclusivos.
          </p>
          <a href="#catalogo" className="inline-block bg-black text-white px-8 py-4 rounded-full font-medium hover:bg-gray-800 transition transform hover:scale-105">
            Ver Catálogo
          </a>
        </div>
      </section>

      {/* 3. CATÁLOGO DE PRODUCTOS */}
      <section id="catalogo" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-10">
          <h2 className="text-2xl font-bold">Recién Llegados</h2>
          <a href="#" className="text-sm font-medium text-teal-600 hover:underline">Ver todo &rarr;</a>
        </div>

        {/* GRID DE PRODUCTOS (Responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
          
          {products.length > 0 ? (
            products.map((product) => (
              <Link key={product.id} href={`/products/${product.slug}`} className="group cursor-pointer block">
                <div key={product.id} className="group cursor-pointer">
                  {/* Contenedor Imagen (Aspecto Vertical) */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg mb-4">
                    {/* Badge Nuevo */}
                    <span className="absolute top-3 left-3 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm z-10">
                      Nuevo
                    </span>
                    
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 ease-in-out"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                        Sin imagen
                      </div>
                    )}  

                    {/* Botón Añadir Rápido (Aparece al Hover) */}
                    <AddToCartButton
                      product={product}
                      className="absolute bottom-4 left-4 right-4 cursor-pointer bg-white text-black py-3 text-sm font-bold shadow-lg translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition duration-300"
                    />
                  </div>

                  {/* Info Producto */}
                  <div>
                    <h3 className="text-sm text-gray-700 group-hover:text-black transition">
                      {product.name}
                    </h3>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm font-medium text-gray-400">
                        {product.category || 'Moda'}
                      </p>
                      <p className="text-sm font-bold text-gray-900">
                        ${Number(product.price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="col-span-4 text-center text-gray-500 py-10">
              No hay productos disponibles o error de conexión.
            </p>
          )}

        </div>
      </section>

      {/* 4. FOOTER SIMPLE */}
      <footer className="bg-gray-900 text-white py-12 text-center">
        <p className="text-gray-500 text-sm">© 2026 MiTienda Headless. Creado con Laravel & Next.js</p>
      </footer>

    </div>
  );
}
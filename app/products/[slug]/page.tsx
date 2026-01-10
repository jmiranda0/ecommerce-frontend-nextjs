import React from 'react';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

// --- FUNCIÓN PARA PEDIR EL PRODUCTO INDIVIDUAL ---
async function getProduct(slug: string) {
  // Asegúrate de que esta URL sea la correcta
  const res = await fetch(`http://127.0.0.1:8000/api/products/${slug}`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    return null; 
  }

  const json = await res.json();
  return json.data; 
}

// --- PÁGINA DE DETALLE CORREGIDA PARA NEXT.JS 15 ---
export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ slug: string }> // <--- CAMBIO 1: Definir como Promesa
}) {
  
  // <--- CAMBIO 2: Desempaquetar con await
  const { slug } = await params; 
  
  // 2. Pedimos los datos a Laravel usando el slug ya listo
  const product = await getProduct(slug);

  // 3. Si no existe, mostramos error 404 simple
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
       {`Producto no encontrado. Revisa que el slug "${slug}" exista en tu API.`}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans pb-20">
      
      {/* NAVBAR SIMPLIFICADO */}
      <nav className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white/90 backdrop-blur z-50">
        <Link href="/" className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-2">
          ← Volver a la tienda
        </Link>
        <div className="text-xl font-bold tracking-tighter">MI<span className="text-teal-600">TIENDA</span></div>
        <div className="w-20"></div> 
      </nav>

      {/* CONTENIDO DEL PRODUCTO */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          
          {/* FOTO GRANDE */}
          <div className="bg-gray-100 rounded-lg overflow-hidden relative aspect-square md:aspect-[3/4]">
             {product.image ? (
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
             ) : (
                <div className="flex items-center justify-center h-full text-gray-400">Sin Imagen</div>
             )}
          </div>

          {/* INFO Y COMPRA */}
          <div className="flex flex-col justify-center">
            
            <span className="text-teal-600 font-bold tracking-widest text-xs uppercase mb-2">
              {product.category || 'Colección General'}
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              {product.name}
            </h1>

            <div className="text-3xl font-medium mb-8">
              ${Number(product.price).toFixed(2)}
            </div>

            <div className="prose text-gray-500 mb-10 leading-relaxed">
              {product.description || 'Sin descripción disponible.'}
            </div>

            <div className="flex gap-4">
              <AddToCartButton product={product} />
              <button className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition">
                ♥
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
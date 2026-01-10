'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '../store/useCart';

export default function CartPage() {
  // 1. Hooks de Zustand
  const { items, removeItem, increaseQuantity, decreaseQuantity, getTotalPrice } = useCart();
  
  // 2. Solución de Hidratación (Obligatoria siempre que leas localStorage al inicio)
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // Usamos setTimeout para evitar el error de "synchronous update"
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer); // Limpieza (buena práctica)
  }, []);

  if (!mounted) return null; // Evita parpadeos

  return (
    <div className="min-h-screen bg-gray-50 font-sans p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Tu Carrito</h1>

        {items.length === 0 ? (
          // ESTADO VACÍO
          <div className="text-center py-20 bg-white rounded-lg shadow">
            <p className="text-xl text-gray-500 mb-6">Tu carrito está vacío</p>
            <Link href="/" className="bg-teal-600 text-white px-6 py-3 rounded-md hover:bg-teal-700">
              Ir a Comprar
            </Link>
          </div>
        ) : (
          // ESTADO CON PRODUCTOS (Grid de 2 columnas)
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* LISTA DE ITEMS (Izquierda) */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-4 rounded-lg shadow flex gap-4 items-center">
                  
                  {/* Imagen */}
                  <div className="w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{item.name}</h3>
                    <p className="text-gray-500 text-sm">Precio unitario: ${item.price}</p>
                  </div>

                  {/* Controles Cantidad */}
                  <div className="flex items-center gap-3 bg-gray-100 px-3 py-1 rounded-full">
                    <button onClick={() => decreaseQuantity(item.id)} className="w-6 h-6 flex items-center justify-center font-bold hover:text-red-500">-</button>
                    <span className="font-medium w-4 text-center">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)} className="w-6 h-6 flex items-center justify-center font-bold hover:text-teal-600">+</button>
                  </div>

                  {/* Precio Total Item */}
                  <div className="text-right">
                    <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} className="text-red-500 text-xs hover:underline mt-1">
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RESUMEN DE PAGO (Derecha) */}
            <div className="bg-white p-6 rounded-lg shadow h-fit">
              <h2 className="text-xl font-bold mb-4">Resumen</h2>
              
              <div className="flex justify-between mb-2 text-gray-600">
                <span>Subtotal</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-4 text-gray-600">
                <span>Envío</span>
                <span>Gratis</span>
              </div>
              
              <div className="border-t pt-4 flex justify-between font-bold text-xl mb-6">
                <span>Total</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>

              <button 
                onClick={() => alert("Aquí iremos al Checkout en el próximo paso")}
                className="w-full bg-black text-white py-3 rounded-md font-bold hover:bg-gray-800 transition"
              >
                Proceder al Pago
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
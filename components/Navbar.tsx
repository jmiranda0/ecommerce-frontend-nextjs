'use client';

import Link from 'next/link';
import { useAuth } from '@/app/store/useAuth';
import CartCounter from './CartCounter';
import { useEffect, useState } from 'react';
import SearchBar from './SearchBar';

export default function Navbar() {
  const { user, logout } = useAuth();
  
  // Estado para controlar la hidratación (Server vs Client)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // EL FIX: Usamos setTimeout con 0ms para diferir la actualización
    // y evitar el error de "synchronous update".
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);

    // Limpieza: Si el componente se desmonta antes, cancelamos el timer
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold tracking-tighter">
          MI<span className="text-teal-600">TIENDA</span>
        </Link>
        <div className="hidden md:block">
          <SearchBar /> 
        </div>
        {/* ENLACES CENTRALES (Desktop) */}
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition">Inicio</Link>
          <Link href="/catalogo" className="hover:text-black transition">Catálogo</Link>
        </div>

        {/* DERECHA: USUARIO Y CARRITO */}
        <div className="flex items-center space-x-5">
          
          {/* LÓGICA DE USUARIO */}
          {/* Solo mostramos esto si 'mounted' es true para evitar error de hidratación */}
          {mounted && user ? (
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="flex items-center gap-4 hover:opacity-80">
                <span className="text-sm font-medium text-gray-700">
                  Hola, {user.name}
                </span>
              </Link>
              <button 
                onClick={logout} 
                className="text-xs text-red-500 hover:text-red-700 font-medium transition"
              >
                Salir
              </button>
            </div>
          ) : (
            // Si no está logueado (o aún cargando), mostramos botón de Entrar
            <Link 
              href="/login" 
              className="text-sm font-medium text-gray-600 hover:text-teal-600 transition"
            >
              Entrar
            </Link>
          )}

          {/* CARRITO */}
          <Link href="/cart" className="text-gray-500 hover:text-black relative group">
            <span className="sr-only">Ver Carrito</span>
            <span className="text-xl">🛒</span>
            {/* El contador ya maneja su propio montado internamente */}
            <CartCounter />
          </Link>

        </div>
      </div>
    </nav>
  );
}
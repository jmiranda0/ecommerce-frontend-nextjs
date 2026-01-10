'use client';

import { useCart } from '@/app/store/useCart';
import { useEffect, useState } from 'react';

export default function CartCounter() {
  const items = useCart((state) => state.items);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Usamos setTimeout para evitar el error de "synchronous update"
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer); // Limpieza (buena práctica)
  }, []);

  if (!mounted) return null;

  const count = items.reduce((acc, item) => acc + item.quantity, 0);
  if (count === 0) return null;

  return (
    <span className="absolute -top-1 -right-2 bg-teal-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
      {count}
    </span>
  );
}
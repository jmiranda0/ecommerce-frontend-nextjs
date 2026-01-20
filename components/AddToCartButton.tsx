'use client';

import { Product, useCart } from "@/app/store/useCart";



interface Props {
  product: Product;
  className?: string;
}

export default function AddToCartButton({ product, className }: Props) {
  const addItem = useCart((state) => state.addItem);

  const isOutOfStock = product.stock === 0;

  // Estilos por defecto (Botón Negro Grande del Detalle)
  const defaultStyles = "flex-1 bg-black text-white py-4 rounded-full font-bold hover:bg-gray-800 transition transform hover:scale-105 active:scale-95 shadow-xl";
  const disabledStyles = "flex-1 bg-gray-300 text-gray-500 py-4 rounded-full font-bold cursor-not-allowed";

  const handleClick = (e: React.MouseEvent) => {
    // ESTO ES CLAVE: Evita que al hacer clic te lleve a la página del producto
    // si el botón está dentro de un <Link>
    e.preventDefault(); 
    e.stopPropagation();

    if (isOutOfStock) return;

    addItem(product);
    alert('¡Agregado al carrito!');
  };

  return (
    <button
      onClick={handleClick}
      // Si nos mandan clases personalizadas (className), las usamos.
      // Si no, usamos las defaultStyles.
      className={isOutOfStock ? disabledStyles : (className || defaultStyles)}
    >
      {isOutOfStock ? 'Agotado' : 'Añadir al Carrito'}
    </button>
  );
}
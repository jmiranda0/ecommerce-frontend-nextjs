import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Define qué es un Producto (Lo que viene de Laravel)
export interface Product {
    id: number;
    name: string;
    price: number;
    stock: number;
    image: string;
    slug: string;
  }
  
  // Define qué es un Item del Carrito (Producto + Cantidad)
  export interface CartItem extends Product {
    quantity: number;
  }

// 2. Definimos las Acciones
// Esto es como los Métodos de tu Controlador.
interface CartState {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  increaseQuantity: (id: number) => void;
  decreaseQuantity: (id: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

// 3. Creamos el Hook (useCart)
export const useCart = create<CartState>()(
  // 'persist' es un middleware que guarda todo en localStorage automáticamente
  persist(
    (set, get) => ({
      items: [],

      // ACCIÓN: AÑADIR
      addItem: (product: Product) => {
        const currentItems = get().items;
        // Buscamos si ya existe el producto en el carrito
        const existingItem = currentItems.find((item) => item.id === product.id);

        if (existingItem) {
          // Si existe, solo sumamos +1 a la cantidad
          set({
            items: currentItems.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          // Si no existe, lo agregamos nuevo
          set({
            items: [...currentItems, { ...product, quantity: 1 }],
          });
        }
      },

      // ACCIÓN: QUITAR UN PRODUCTO ENTERO
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },

      // ACCIÓN: SUMAR CANTIDAD (+)
      increaseQuantity: (id) => {
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        });
      },

      // ACCIÓN: RESTAR CANTIDAD (-)
      decreaseQuantity: (id) => {
        const currentItems = get().items;
        const item = currentItems.find((i) => i.id === id);
        
        if (item && item.quantity > 1) {
          set({
            items: currentItems.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity - 1 } : i
            ),
          });
        } else {
          // Si llega a 0, lo borramos
          set({ items: currentItems.filter((i) => i.id !== id) });
        }
      },

      // ACCIÓN: VACIAR CARRITO
      clearCart: () => set({ items: [] }),

      // GETTER: CALCULAR TOTAL
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
    }),
    {
      name: 'shopping-cart-storage', // Nombre de la "cookie" en el navegador
    }
  )
);
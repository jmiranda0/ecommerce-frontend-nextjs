'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/app/store/useCart';
import { useAuth } from '@/app/store/useAuth';

export default function CheckoutPage() {
  const router = useRouter();
  
  // 1. Traemos datos de los Stores
  const { items, getTotalPrice, clearCart } = useCart();
  const { user, token } = useAuth();

  // 2. Estado del Formulario de Envío
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    zip_code: '',
    phone: '',
    payment_method: 'cash' // Por defecto efectivo
  });

  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  // 3. Protección: Si no hay usuario o carrito vacío, fuera de aquí
  useEffect(() => {
    setMounted(true);
    if (!token) {
      router.push('/login');
    } else if (items.length === 0) {
      router.push('/cart');
    }
  }, [token, items, router]);

  if (!mounted || !user) return null; // Evitar parpadeos

  // 4. Lógica de Envío
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Preparamos los items como los pide Laravel (id, quantity, price)
    const orderItems = items.map(item => ({
      id: item.id,
      quantity: item.quantity,
      price: item.price
    }));

    try {
      const res = await fetch('http://127.0.0.1:8000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}` // <--- CLAVE: Enviamos el token
        },
        body: JSON.stringify({
          customer_name: user.name,   // Usamos datos del usuario logueado
          customer_email: user.email,
          customer_phone: formData.phone,
          address: formData.address,
          city: formData.city,
          zip_code: formData.zip_code,
          payment_method: formData.payment_method,
          items: orderItems
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Error al procesar el pedido');
      }

      // ¡ÉXITO!
      alert(`Pedido #${data.order_id} creado con éxito!`);
      clearCart(); // Vaciamos el carrito
      router.push('/'); // Redirigir al Home (o a una página de "Gracias")

    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* FORMULARIO IZQUIERDA */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-6">Datos de Envío</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Nombre y Email (Solo lectura, vienen del usuario) */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs text-gray-500">Nombre</label>
                    <input type="text" value={user.name} disabled className="w-full bg-gray-100 border rounded p-2 text-gray-600" />
                </div>
                <div>
                    <label className="text-xs text-gray-500">Email</label>
                    <input type="text" value={user.email} disabled className="w-full bg-gray-100 border rounded p-2 text-gray-600" />
                </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Teléfono</label>
              <input 
                type="text" required 
                className="w-full border rounded p-2"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Dirección</label>
              <textarea 
                required 
                className="w-full border rounded p-2"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-1">Ciudad</label>
                    <input 
                        type="text" required 
                        className="w-full border rounded p-2"
                        value={formData.city}
                        onChange={e => setFormData({...formData, city: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-1">Código Postal</label>
                    <input 
                        type="text" required 
                        className="w-full border rounded p-2"
                        value={formData.zip_code}
                        onChange={e => setFormData({...formData, zip_code: e.target.value})}
                    />
                </div>
            </div>

            <div className="pt-4 border-t">
                <h3 className="font-bold mb-3">Método de Pago</h3>
                <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="payment" 
                            value="cash"
                            checked={formData.payment_method === 'cash'}
                            onChange={e => setFormData({...formData, payment_method: e.target.value})}
                        />
                        <span>Efectivo / Contraentrega</span>
                    </label>
                    
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="payment" 
                            value="stripe"
                            checked={formData.payment_method === 'stripe'}
                            onChange={e => setFormData({...formData, payment_method: e.target.value})}
                        />
                        <span>Tarjeta (Stripe)</span>
                    </label>
                </div>
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-black text-white py-3 rounded font-bold hover:bg-gray-800 disabled:opacity-50 mt-4"
            >
                {loading ? 'Procesando...' : `Confirmar Pedido ($${getTotalPrice().toFixed(2)})`}
            </button>
          </form>
        </div>

        {/* RESUMEN DERECHA */}
        <div className="bg-white p-6 rounded-lg shadow h-fit">
            <h2 className="text-xl font-bold mb-4">Resumen del Pedido</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto mb-4">
                {items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.quantity}x {item.name}</span>
                        <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
            </div>
            <div className="border-t pt-4 flex justify-between font-bold text-xl">
                <span>Total</span>
                <span>${getTotalPrice().toFixed(2)}</span>
            </div>
        </div>

      </div>
    </div>
  );
}
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../store/useAuth';
import Link from 'next/link';

// Definimos los tipos de datos que vienen de la API
interface OrderItem {
  id: number;
  product: { name: string; image: string } | null; // El producto podría haberse borrado
  quantity: number;
  unit_price: string; // Laravel suele mandar decimales como string en JSON
  total_price: string;
}

interface Order {
  id: number;
  status: string;
  total_amount: string;
  created_at: string;
  items: OrderItem[];
}

export default function DashboardPage() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Si no hay token, mandarlo al login
    if (!token) {
      router.push('/login');
      return;
    }

    // Pedir los pedidos a la API
    fetch('http://127.0.0.1:8000/api/orders', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setOrders(data.data);
      }
    })
    .catch(err => console.error(err))
    .finally(() => setLoading(false));

  }, [token, router]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* CABECERA DEL DASHBOARD */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Mi Cuenta</h1>
            <p className="text-gray-500">Bienvenido de nuevo, {user.name}</p>
          </div>
          <Link 
            href="/dashboard/profile"
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-sm font-medium transition"
          >
            Editar Perfil
          </Link>
          <button 
            onClick={() => { logout(); router.push('/'); }}
            className="text-red-600 border border-red-200 px-4 py-2 rounded hover:bg-red-50 text-sm font-medium"
          >
            Cerrar Sesión
          </button>
        </div>

        <h2 className="text-xl font-bold mb-4">Mis Pedidos Recientes</h2>

        {loading ? (
          <p>Cargando pedidos...</p>
        ) : orders.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow text-center">
            <p className="text-gray-500 mb-4">Aún no has realizado ninguna compra.</p>
            <Link href="/" className="text-teal-600 font-bold hover:underline">Ir a comprar</Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-100">
                
                {/* Cabecera del Pedido */}
                <div className="bg-gray-50 px-6 py-4 flex flex-wrap gap-4 justify-between items-center text-sm">
                  <div>
                    <span className="block text-gray-500">Pedido realizado</span>
                    <span className="font-medium text-gray-900">
                      {new Date(order.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-gray-500">Total</span>
                    <span className="font-medium text-gray-900">${Number(order.total_amount).toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="block text-gray-500">Estado</span>
                    <span className={`font-bold uppercase text-xs px-2 py-1 rounded 
                      ${order.status === 'new' ? 'bg-blue-100 text-blue-800' : 
                        order.status === 'delivered' ? 'bg-green-100 text-green-800' : 
                        'bg-gray-200 text-gray-800'}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="text-gray-500">
                    ID: #{order.id}
                  </div>
                </div>

                {/* Lista de Productos del Pedido */}
                <div className="px-6 py-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 mb-4 last:mb-0 items-center">
                      <div className="w-16 h-16 bg-gray-200 rounded shrink-0 overflow-hidden">
                        {item.product?.image ? (
                           <img src={item.product.image} className="w-full h-full object-cover"/> 
                        ) : null}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{item.product?.name || 'Producto Eliminado'}</h4>
                        <p className="text-sm text-gray-500">Cantidad: {item.quantity}</p>
                      </div>
                      <div className="font-medium">
                        ${Number(item.unit_price).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
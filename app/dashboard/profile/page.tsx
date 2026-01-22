'use client';
 import { useState, useEffect } from 'react';
 import { useAuth } from '../../store/useAuth';
 import { useRouter } from 'next/navigation';


 export default function ProfilePage() {
    const { user, token, setLogin } = useAuth();
    const router = useRouter();
  
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
            if (user) {
                setName(user.name); 
                setEmail(user.email);
            } else {
                router.push('/login');
            }
        }, [user, router]);

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(''); setError('');
        try {
            const res = await fetch('http://127.0.0.1:8000/api/profile', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ name, email })
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || 'Error al actualizar');
                setMessage('Perfil actualizado');
            
            if (user && token) setLogin(data.user, token);
        } catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
              } else {
                setError('Ocurrió un error desconocido');
              }
        }
    };
    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage(''); setError('');
        if (newPassword !== confirmPassword) {
            setError('Las nuevas contraseñas no coinciden');
            return;
        }
        try {

            const res = await fetch('http://127.0.0.1:8000/api/profile/password', {
                method: 'PUT',
                headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ 
                    current_password: currentPassword,
                    password: newPassword,
                    password_confirmation: confirmPassword
                })
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data.message || 'Error al cambiar contraseña');
              setMessage('Contraseña cambiada con éxito');
              setCurrentPassword(''); 
              setNewPassword(''); 
              setConfirmPassword('');
               

        }catch (error: unknown) {
            if (error instanceof Error) {
                setError(error.message);
              } else {
                setError('Ocurrió un error desconocido');
              }
        }
    }

    return (
        <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow mt-10">
            <h1 className="text-2xl font-bold mb-6">Editar Perfil</h1>
      
            {message && <div className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</div>}
            {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}

            {/* FORMULARIO DATOS */}
            <form onSubmit={handleUpdateProfile} className="mb-10 border-b pb-10">
                <h2 className="text-lg font-semibold mb-4">Información Personal</h2>
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <button type="submit" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 w-fit">
                        Guardar Cambios
                    </button>
                </div>
            </form>

            {/* FORMULARIO PASSWORD */}
            <form onSubmit={handleChangePassword}>
                <h2 className="text-lg font-semibold mb-4">Cambiar Contraseña</h2>
                <div className="grid gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contraseña Actual</label>
                        <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nueva Contraseña</label>
                        <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Confirmar Nueva</label>
                        <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="w-full border p-2 rounded" />
                    </div>
                    <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-fit">
                        Actualizar Contraseña
                    </button>
                </div>
            </form>
        </div>
    );
 }
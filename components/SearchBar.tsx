'use client';
 import { useRouter, useSearchParams } from 'next/navigation';
 import { useState } from 'react';

 export default function SearchBar() {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Estado inicial basado en la URL actual (para no perder la búsqueda al recargar)
    const [term, setTerm] = useState(searchParams.get('search') || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // Navegamos al home con el parámetro ?search=...
        router.push(`/?search=${encodeURIComponent(term)}`);
    };
    
    return (
    <form onSubmit={handleSearch} className="relative w-full max-w-sm">
        <input
            type="text"
            placeholder="Buscar productos..."
            className="w-full border border-gray-300 rounded-full py-2 px-4 pl-10 focus:outline-none focus:border-teal-500"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
        />
        <button type="submit" className="absolute left-3 top-2.5 text-gray-400"></button>
        
    </form>
    );
 }
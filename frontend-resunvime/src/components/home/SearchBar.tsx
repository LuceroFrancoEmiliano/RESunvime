'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Sparkles } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/resumenes?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push('/resumenes');
    }
  };

  const quickTags = [
    'Anatomía',
    'Álgebra Lineal',
    'Bases de Datos',
    'Microeconomía',
    'Histología',
    'Gestión Ambiental'
  ];

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscá por materia, carrera o apunte (Ej: Álgebra, Anatomía...)"
            className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 bg-white shadow-xl focus:outline-none focus:ring-4 focus:ring-unvime-salud/40 text-base placeholder:text-gray-400 font-medium transition-all"
          />
        </div>

        <button
          type="submit"
          className="bg-unvime-economia hover:bg-orange-600 active:scale-98 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl hover:shadow-orange-500/20 text-base flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Search className="w-4 h-4" />
          <span>Buscar</span>
        </button>
      </form>

      {/* Etiquetas de búsqueda rápida */}
      <div className="mt-3.5 flex items-center gap-2 flex-wrap text-xs text-gray-300">
        <span className="flex items-center gap-1 text-gray-400 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
          Búsquedas populares:
        </span>
        {quickTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setQuery(tag);
              router.push(`/resumenes?q=${encodeURIComponent(tag)}`);
            }}
            className="bg-white/10 hover:bg-white/20 border border-white/15 px-2.5 py-1 rounded-lg text-white font-medium transition-all cursor-pointer text-[11px]"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

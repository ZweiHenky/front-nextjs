import React from 'react'
import { FaSearch } from 'react-icons/fa';

interface BuscadorProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  handleSearchClick: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

const Buscador = ({searchTerm, setSearchTerm, handleSearchClick, onKeyDown}:BuscadorProps) => {
  return (
    <>
        <h1 className="text-3xl font-bold mb-4">Ofertas disponibles</h1>
            <p className="mb-6">
              Encuentra las mejores oportunidades laborales que se adapten a tu perfil.
            </p>
        
            {/* Input + botón responsivo */}
            <div className="flex flex-col sm:flex-row items-stretch gap-2 mb-10">
              <div className="flex-grow bg-gradient-to-r from-slate-800/80 via-slate-700/70 to-slate-600/60 rounded sm:rounded-l p-[1px]">
                <input
                  type="text"
                  placeholder="Buscar ofertas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={onKeyDown}
                  className="w-full px-4 py-2 rounded sm:rounded-l text-white bg-slate-800/80 focus:outline-none"
                />
              </div>
              <button
                onClick={handleSearchClick}
                className="px-4 py-2 bg-[#2d334d] border border-gray-500 text-white rounded sm:rounded-r hover:bg-gray-900 transition flex items-center justify-center"
                aria-label="Buscar ofertas"
              >
                <FaSearch />
              </button>
            </div>
    </>
  )
}

export default Buscador

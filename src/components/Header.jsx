import React from 'react';

const Header = ({ totalMovies }) => {
    return (
        <div className="relative pt-10 pb-6 px-8">
            {/* Fondo degradado */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-red-900/20 to-transparent pointer-events-none" />

            {/* Título y Contador */}
            <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-end justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-5xl font-black tracking-tighter mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-500">
                        CUEVANA
                    </h1>
                    <p className="text-gray-400 font-medium text-lg">
                        Lo más popular..
                    </p>
                </div>
                <div className="hidden md:block">
          <span className="px-4 py-2 rounded-full border border-gray-700 bg-gray-800/50 backdrop-blur-md text-sm font-semibold text-gray-300">
            {totalMovies} Títulos Disponibles
          </span>
                </div>
            </div>
        </div>
    );
};
export default Header;
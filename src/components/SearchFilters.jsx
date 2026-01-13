import React from 'react';

const SearchFilters = ({ searchTerm, handleSearch, selectedGenre, handleGenreChange, genres }) => {
    return (
        <div className="relative z-10 max-w-7xl mx-auto mb-8 px-8">
            <div className="flex flex-col sm:flex-row gap-4">

                {/* Input Buscador */}
                <div className="relative flex-grow group">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </div>
                    <input
                        type="text"
                        className="block w-full p-4 pl-10 text-sm text-white bg-gray-900/80 border border-gray-700 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent placeholder-gray-500 outline-none transition-all shadow-lg"
                        placeholder="Buscar películas (ej. Batman, Avengers)..."
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </div>

                {/* Select Filtro */}
                <div className="relative min-w-[200px]">
                    <select
                        className="block w-full p-4 text-sm text-white bg-gray-900/80 border border-gray-700 rounded-xl focus:ring-2 focus:ring-red-600 focus:border-transparent outline-none appearance-none cursor-pointer shadow-lg"
                        value={selectedGenre}
                        onChange={handleGenreChange}
                    >
                        <option value="">Todos los géneros</option>
                        {genres.map((genre) => (
                            <option key={genre.id} value={genre.id}>
                                {genre.name}
                            </option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchFilters;
import { useEffect, useState } from "react";
import { ApiMovie } from "./service/api-movie.js";
import { buildUrlImage } from "./utils/buildUrlImage.js";
import Modal from "./components/Modal.jsx";

function App() {
    const [movies, setMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [selectedGenre, setSelectedGenre] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const [isOpenModal, setIsOpenModal] = useState(false);
    const [selectedMovie, setSelectedMovie] = useState(null);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const popResponse = await ApiMovie.getPopularMovies();
                setMovies(popResponse.results);

                const genreResponse = await ApiMovie.getGenres();
                setGenres(genreResponse.genres);
            } catch (error) {
                console.error("Error cargando datos:", error);
            }
        };

        fetchInitialData();
    }, []);

    const handleSearch = async (e) => {
        const term = e.target.value;
        setSearchTerm(term);
        setSelectedGenre('');

        if (term.length > 2) {
            const response = await ApiMovie.searchMovies(term);
            setMovies(response.results);
        } else if (term.length === 0) {
            const response = await ApiMovie.getPopularMovies();
            setMovies(response.results);
        }
    };

    const handleGenreChange = async (e) => {
        const genreId = e.target.value;
        setSelectedGenre(genreId);
        setSearchTerm('');

        if (genreId) {
            const response = await ApiMovie.getMoviesByGenre(genreId);
            setMovies(response.results);
        } else {
            const response = await ApiMovie.getPopularMovies();
            setMovies(response.results);
        }
    };

    const handleOpenModal = (movie) => {
        setSelectedMovie(movie);
        setIsOpenModal(true);
    };

    return (
        <>
            <div className="min-h-screen bg-[#0f0f0f] text-white font-sans selection:bg-red-600 selection:text-white pb-20">

                {/* HEADER con efecto Glow */}
                <div className="relative pt-10 pb-6 px-8">
                    <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-red-900/20 to-transparent pointer-events-none" />

                    {/* TÍTULO Y CONTADOR */}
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
                                {movies.length} Títulos Disponibles
                            </span>
                        </div>
                    </div>

                    {/* --- NUEVA BARRA DE BÚSQUEDA Y FILTRO --- */}
                    <div className="relative z-10 max-w-7xl mx-auto mb-8">
                        <div className="flex flex-col sm:flex-row gap-4">

                            {/* Input Buscador */}
                            <div className="relative flex-grow group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                    <svg className="w-5 h-5 text-gray-400 group-focus-within:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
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
                                {/* Flecha personalizada del select */}
                                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-gray-400">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* GRID DE PELÍCULAS */}
                <div className="max-w-7xl mx-auto px-8">
                    {/* Mensaje si no hay resultados */}
                    {movies.length === 0 && (
                        <div className="text-center py-20 text-gray-500">
                            <p className="text-xl">No se encontraron películas.</p>
                        </div>
                    )}

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                        {movies.map((movie) => (
                            <li
                                key={movie.id}
                                onClick={() => handleOpenModal(movie)} // Actualizado para pasar datos
                                className="group relative w-full bg-gray-900 rounded-xl overflow-hidden shadow-xl shadow-black/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-red-900/20 ring-1 ring-white/5 hover:ring-white/20 cursor-pointer"
                            >
                                {/* IMAGEN + EFECTOS */}
                                <div className="relative aspect-[2/3] overflow-hidden">
                                    <img
                                        src={buildUrlImage(movie.poster_path)}
                                        alt={movie.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />

                                    {/* Badge Rating */}
                                    <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-md bg-black/40 backdrop-blur-md border border-white/10 shadow-lg z-10">
                                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                        <span className="text-xs font-bold text-white">
                                            {movie.vote_average.toFixed(1)}
                                        </span>
                                    </div>
                                </div>

                                {/* CONTENIDO DE TEXTO */}
                                <div className="absolute bottom-0 left-0 w-full p-4 transform transition-transform duration-300 group-hover:translate-y-0 translate-y-1">
                                    <span className="text-[10px] uppercase tracking-wider text-red-400 font-bold mb-1 block">
                                        {movie.release_date?.split('-')[0] || 'PELÍCULA'}
                                    </span>
                                    <h2 className="text-white text-lg font-bold leading-tight line-clamp-2 group-hover:text-red-500 transition-colors">
                                        {movie.title}
                                    </h2>
                                    <div className="w-0 group-hover:w-full h-0.5 bg-red-600 mt-3 transition-all duration-500 ease-out" />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <Modal
                isOpen={isOpenModal}
                onClose={() => setIsOpenModal(false)}
                movie={selectedMovie}
            />
        </>
    )
}

export default App;
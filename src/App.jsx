import { useEffect, useState } from "react";
import { ApiMovie } from "./service/api-movie.js";
import Modal from "./components/Modal.jsx";
import MovieList from "./components/MovieList.jsx";
import SearchFilters from "./components/SearchFilters.jsx";
import Header from "./components/Header.jsx";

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
        <div className="min-h-screen bg-[#0f0f0f] text-white font-sans selection:bg-red-600 selection:text-white pb-20">

            <Header totalMovies={movies.length} />

            <SearchFilters
                searchTerm={searchTerm}
                handleSearch={handleSearch}
                selectedGenre={selectedGenre}
                handleGenreChange={handleGenreChange}
                genres={genres}
            />

            <MovieList
                movies={movies}
                onMovieClick={handleOpenModal}
            />

            <Modal
                isOpen={isOpenModal}
                onClose={() => setIsOpenModal(false)}
                movie={selectedMovie}
            />
        </div>
    )
}

export default App;
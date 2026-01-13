import {movieInstance} from "../http/api-movie.instance.js";


export const ApiMovie = {
    getPopularMovies: async () => {
        const response = await movieInstance.get('/discover/movie?sort_by=popularity.desc');
        return response.data;
    },
    searchMovies: async (query) => {
        const response = await movieInstance.get(`/search/movie`, { params: { query } });
        return response.data;
    },
    getGenres: async () => {
        const response = await movieInstance.get('/genre/movie/list');
        return response.data;
    },
    getMoviesByGenre: async (genreId) => {
        const response = await movieInstance.get('/discover/movie', { params: { with_genres: genreId } });
        return response.data;
    },
    getMovieDetails: async (movieId) => {
        // append_to_response nos ahorra hacer 3 peticiones separadas
        const response = await movieInstance.get(`/movie/${movieId}`, {
            params: {
                append_to_response: 'credits,videos'
            }
        });
        return response.data;
    }
};
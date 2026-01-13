import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onMovieClick }) => {
    if (movies.length === 0) {
        return (
            <div className="text-center py-20 text-gray-500">
                <p className="text-xl">No se encontraron películas.</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {movies.map((movie) => (
                    <MovieCard
                        key={movie.id}
                        movie={movie}
                        onClick={onMovieClick}
                    />
                ))}
            </ul>
        </div>
    );
};

export default MovieList;
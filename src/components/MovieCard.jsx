import React from 'react';
import { buildUrlImage } from "../utils/buildUrlImage.js"; // Ajusta la ruta según tu estructura

const MovieCard = ({ movie, onClick }) => {
    return (
        <li
            onClick={() => onClick(movie)}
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
    );
};

export default MovieCard;
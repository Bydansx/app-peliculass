import React, { useEffect, useState } from 'react';
import { ApiMovie } from "../service/api-movie.js";

// Importamos los sub-componentes
import HeroSection from './modal-cs/HeroSection';
import InfoSection from './modal-cs/InfoSection';

const Modal = ({ isOpen, onClose, movie }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);
    const [trailer, setTrailer] = useState(null);

    // LÓGICA DE DATOS
    useEffect(() => {
        if (isOpen && movie?.id) {
            setLoading(true);
            setDetails(null);
            setTrailer(null);

            ApiMovie.getMovieDetails(movie.id)
                .then((data) => {
                    setDetails(data);
                    const officialTrailer = data.videos?.results.find(
                        vid => vid.site === "YouTube" && (vid.type === "Trailer" || vid.type === "Teaser")
                    );
                    setTrailer(officialTrailer);
                })
                .catch(err => console.error(err))
                .finally(() => setLoading(false));
        }
    }, [isOpen, movie]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fadeIn"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="relative w-full max-w-7xl bg-[#181818] rounded-2xl overflow-hidden shadow-2xl shadow-red-900/20 max-h-[95vh] flex flex-col">

                {/* BOTÓN CERRAR */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-30 p-2 bg-black/60 hover:bg-red-600 rounded-full text-white transition-colors border border-white/10"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>

                {loading || !details ? (
                    // LOADING STATE (Podrías incluso hacerlo un componente <LoadingView />)
                    <div className="h-96 flex items-center justify-center text-white">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                    </div>
                ) : (
                    // CONTENIDO DIVIDIDO EN COMPONENTES
                    <div className="overflow-y-auto custom-scrollbar">

                        <HeroSection
                            trailer={trailer}
                            backdropPath={details.backdrop_path}
                            posterPath={details.poster_path}
                        />

                        <InfoSection
                            details={details}
                        />

                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
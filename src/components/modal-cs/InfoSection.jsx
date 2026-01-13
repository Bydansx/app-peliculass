import React from 'react';
import { buildUrlImage } from "../../utils/buildUrlImage";
import CastList from './CastList';

const InfoSection = ({ details }) => {

    // Función helper interna o importada
    const formatRuntime = (minutes) => {
        const h = Math.floor(minutes / 60);
        const m = minutes % 60;
        return `${h}h ${m}m`;
    };

    return (
        <div className="p-6 md:p-8 bg-[#181818] text-white">
            <div className="flex flex-col md:flex-row gap-8">

                {/* POSTER (Visible en desktop) */}
                <div className="hidden md:block flex-shrink-0 w-48 -mt-6 relative z-10 rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/20">
                    <img src={buildUrlImage(details.poster_path)} alt={details.title} className="w-full h-auto" />
                </div>

                {/* TEXTOS */}
                <div className="flex-grow space-y-4">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2">{details.title}</h2>
                        {details.tagline && <p className="text-gray-400 italic text-lg">"{details.tagline}"</p>}
                    </div>

                    {/* METADATOS */}
                    <div className="flex flex-wrap items-center gap-3 text-sm font-semibold">
                        <span className="text-green-400">{details.vote_average.toFixed(1)} Puntos</span>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-300">{details.release_date?.split('-')[0]}</span>
                        <span className="text-gray-400">|</span>
                        <span className="border border-gray-600 px-2 py-0.5 rounded text-gray-300 text-xs">
                            {details.runtime ? formatRuntime(details.runtime) : 'N/A'}
                        </span>
                        <div className="flex gap-2 ml-2">
                            {details.genres?.map(g => (
                                <span key={g.id} className="text-red-400 text-xs border border-red-900/50 bg-red-900/10 px-2 py-0.5 rounded-full">
                                    {g.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* SINOPSIS */}
                    <p className="text-gray-300 leading-relaxed text-base pt-2">
                        {details.overview || "No hay sinopsis disponible."}
                    </p>

                    {/* COMPONENTE DE ACTORES */}
                    <CastList cast={details.credits?.cast} />

                    {/* BOTÓN ACCIÓN */}
                    <div className="pt-4">
                        <button className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition-transform active:scale-95 shadow-lg shadow-red-900/30">
                            Reproducir Película
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InfoSection;
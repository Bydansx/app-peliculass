import React from 'react';
import { buildUrlImage } from "../../utils/buildUrlImage";

const CastList = ({ cast }) => {
    if (!cast || cast.length === 0) return null;

    return (
        <div className="pt-6 border-t border-gray-800 mt-6">
            <h3 className="text-white font-bold mb-4 text-lg">Reparto Principal</h3>
            <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                {cast.slice(0, 10).map((actor) => (
                    <div key={actor.id} className="w-20 flex-shrink-0 text-center group cursor-pointer">
                        <div className="w-16 h-16 mx-auto rounded-full overflow-hidden mb-2 ring-2 ring-gray-700 group-hover:ring-red-500 transition-all">
                            <img
                                src={actor.profile_path ? buildUrlImage(actor.profile_path) : `https://ui-avatars.com/api/?name=${actor.name}&background=random`}
                                alt={actor.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-xs text-white font-medium truncate">{actor.name}</p>
                        <p className="text-[10px] text-gray-500 truncate">{actor.character}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CastList;
import React from 'react';
import { buildUrlImage } from "../../utils/buildUrlImage";

const HeroSection = ({ trailer, backdropPath, posterPath }) => {
    return (
        <div className="relative aspect-video w-full bg-black">
            {trailer ? (
                <iframe
                    className="w-full h-full absolute inset-0"
                    src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=0&rel=0`}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            ) : (
                <>
                    <img
                        src={buildUrlImage(backdropPath || posterPath)}
                        className="w-full h-full object-cover opacity-80"
                        alt="backdrop"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent" />
                </>
            )}
        </div>
    );
};

export default HeroSection;
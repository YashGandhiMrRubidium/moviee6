import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TVShowCard = ({ show, onClick }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(show);
    } else {
      navigate(`/tv/${show.id}`);
    }
  };

  return (
    <div
      className="cursor-pointer group"
      onClick={handleClick}
      data-testid={`tvshow-card-${show.id}`}
    >
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-white/5 mb-2">
        {show.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
            alt={show.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            No Image
          </div>
        )}
        
        {/* Rating Badge */}
        {show.vote_average > 0 && (
          <div className="absolute top-2 right-2 glass-effect px-2 py-1 rounded-full flex items-center gap-1">
            <Star size={14} className="text-white fill-white" />
            <span className="text-xs font-bold">{show.vote_average.toFixed(1)}</span>
          </div>
        )}
      </div>
      
      <h3 className="text-sm font-semibold line-clamp-2 mb-1">{show.name}</h3>
      {show.first_air_date && (
        <p className="text-xs text-gray-500">{new Date(show.first_air_date).getFullYear()}</p>
      )}
    </div>
  );
};

export default TVShowCard;

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API, USER_ID } from '../App';
import { Skeleton } from '../components/ui/skeleton';
import { Heart, Bookmark, Star, Calendar, PlayCircle, ArrowLeft, Tv } from 'lucide-react';
import { toast } from 'sonner';

const TVShowDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [selectedTrailer, setSelectedTrailer] = useState(null);

  useEffect(() => {
    if (id) {
      window.scrollTo(0, 0);
      fetchShowDetails();
      checkFavorite();
      checkWatchlist();
    }
  }, [id]);

  const fetchShowDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/tv/${id}`);
      setShow(response.data);
      
      const videos = response.data.videos?.results || [];
      const trailer = videos.find(v => v.type === 'Trailer' && v.site === 'YouTube') || videos[0];
      setSelectedTrailer(trailer);
    } catch (error) {
      console.error('Error fetching TV show details:', error);
      toast.error('Failed to load TV show details');
    }
    setLoading(false);
  };

  const checkFavorite = async () => {
    try {
      const response = await axios.get(`${API}/tv/favorites/${USER_ID}/check/${id}`);
      setIsFavorite(response.data.is_favorite);
    } catch (error) {
      console.error('Error checking favorite:', error);
    }
  };

  const checkWatchlist = async () => {
    try {
      const response = await axios.get(`${API}/tv/watchlist/${USER_ID}/check/${id}`);
      setInWatchlist(response.data.in_watchlist);
    } catch (error) {
      console.error('Error checking watchlist:', error);
    }
  };

  const toggleFavorite = async () => {
    try {
      if (isFavorite) {
        await axios.delete(`${API}/tv/favorites/${USER_ID}/${id}`);
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await axios.post(`${API}/tv/favorites`, {
          user_id: USER_ID,
          tv_id: parseInt(id),
          tv_data: {
            id: show.id,
            name: show.name,
            poster_path: show.poster_path,
            vote_average: show.vote_average,
            first_air_date: show.first_air_date,
            overview: show.overview
          }
        });
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Failed to update favorites');
    }
  };

  const toggleWatchlist = async () => {
    try {
      if (inWatchlist) {
        await axios.delete(`${API}/tv/watchlist/${USER_ID}/${id}`);
        setInWatchlist(false);
        toast.success('Removed from watchlist');
      } else {
        await axios.post(`${API}/tv/watchlist`, {
          user_id: USER_ID,
          tv_id: parseInt(id),
          tv_data: {
            id: show.id,
            name: show.name,
            poster_path: show.poster_path,
            vote_average: show.vote_average,
            first_air_date: show.first_air_date,
            overview: show.overview
          }
        });
        setInWatchlist(true);
        toast.success('Added to watchlist');
      }
    } catch (error) {
      console.error('Error toggling watchlist:', error);
      toast.error('Failed to update watchlist');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20">
        <div className="p-6">
          <Skeleton className="w-full h-[50vh] bg-white/5 mb-4" />
          <Skeleton className="w-3/4 h-8 bg-white/5 mb-2" />
          <Skeleton className="w-full h-4 bg-white/5 mb-2" />
          <Skeleton className="w-full h-4 bg-white/5" />
        </div>
      </div>
    );
  }

  if (!show) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>TV Show not found</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 glass-effect px-6 py-2 rounded-full hover:bg-white/10 transition-all duration-300"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      {/* Backdrop */}
      <div className="relative h-[60vh] overflow-hidden">
        {show.backdrop_path ? (
          <img
            src={`https://image.tmdb.org/t/p/original${show.backdrop_path}`}
            alt={show.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 glass-effect p-3 rounded-full hover:bg-white/20 transition-all duration-300 z-10"
          data-testid="back-button"
        >
          <ArrowLeft size={24} />
        </button>

        {/* Show Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 animate-fade-in" style={{ fontFamily: 'Space Mono, monospace' }}>
            {show.name}
          </h1>
          
          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm">
            <div className="flex items-center gap-2">
              <Star size={18} className="text-white fill-white" />
              <span className="font-bold">{show.vote_average?.toFixed(1)}</span>
              <span className="text-gray-400">({show.vote_count} votes)</span>
            </div>
            
            {show.first_air_date && (
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{new Date(show.first_air_date).getFullYear()}</span>
              </div>
            )}
            
            {show.number_of_seasons && (
              <div className="flex items-center gap-2">
                <Tv size={18} />
                <span>{show.number_of_seasons} Season{show.number_of_seasons !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate(`/watch/tv/${id}`)}
              className="glass-effect px-6 py-3 rounded-full flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-all duration-300"
              data-testid="watch-button"
            >
              <PlayCircle size={20} />
              <span>Watch Now</span>
            </button>
            
            {selectedTrailer && (
              <button
                onClick={() => setShowTrailer(!showTrailer)}
                className="glass-effect px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/20 transition-all duration-300"
                data-testid="play-trailer-button"
              >
                <PlayCircle size={20} />
                <span>{showTrailer ? 'Hide Trailer' : 'Play Trailer'}</span>
              </button>
            )}
            
            <button
              onClick={toggleFavorite}
              className={`glass-effect px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 ${
                isFavorite ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
              data-testid="toggle-favorite-button"
            >
              <Heart size={20} className={isFavorite ? 'fill-white' : ''} />
              <span>{isFavorite ? 'Favorited' : 'Favorite'}</span>
            </button>
            
            <button
              onClick={toggleWatchlist}
              className={`glass-effect px-6 py-3 rounded-full flex items-center gap-2 transition-all duration-300 ${
                inWatchlist ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
              data-testid="toggle-watchlist-button"
            >
              <Bookmark size={20} className={inWatchlist ? 'fill-white' : ''} />
              <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trailer */}
        {showTrailer && selectedTrailer && (
          <div className="py-8 animate-fade-in">
            <div className="aspect-video w-full rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${selectedTrailer.key}`}
                title="TV Show Trailer"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                data-testid="trailer-iframe"
              />
            </div>
          </div>
        )}

        {/* Details */}
        <div className="py-8 space-y-8">
          {/* Overview */}
          <div>
            <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>OVERVIEW</h2>
            <p className="text-gray-300 leading-relaxed">{show.overview}</p>
          </div>

          {/* Genres */}
          {show.genres && show.genres.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>GENRES</h2>
              <div className="flex flex-wrap gap-2">
                {show.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="glass-effect px-4 py-2 rounded-full text-sm border border-white/20"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Seasons */}
          {show.seasons && show.seasons.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>SEASONS</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {show.seasons.filter(s => s.season_number > 0).map((season) => (
                  <div key={season.id} className="text-center group cursor-pointer">
                    <div className="aspect-[2/3] rounded-lg overflow-hidden mb-2 bg-white/5">
                      {season.poster_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w300${season.poster_path}`}
                          alt={season.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                          No Image
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-semibold">{season.name}</p>
                    <p className="text-xs text-gray-500">{season.episode_count} Episodes</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cast */}
          {show.credits?.cast && show.credits.cast.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>CAST</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {show.credits.cast.slice(0, 10).map((person) => (
                  <div key={person.id} className="text-center">
                    <div className="aspect-square rounded-lg overflow-hidden mb-2 bg-white/5">
                      {person.profile_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w200${person.profile_path}`}
                          alt={person.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                          No Image
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-semibold">{person.name}</p>
                    <p className="text-xs text-gray-500">{person.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Similar Shows */}
          {show.similar?.results && show.similar.results.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>SIMILAR SHOWS</h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-4">
                {show.similar.results.slice(0, 12).map((similar) => (
                  <div
                    key={similar.id}
                    className="cursor-pointer group"
                    onClick={() => navigate(`/tv/${similar.id}`)}
                  >
                    <div className="aspect-[2/3] rounded-lg overflow-hidden bg-white/5">
                      {similar.poster_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w300${similar.poster_path}`}
                          alt={similar.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-600 text-xs">
                          No Image
                        </div>
                      )}
                    </div>
                    <p className="text-xs mt-2 line-clamp-2">{similar.name}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TVShowDetailPage;

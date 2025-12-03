import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

const VIDEO_SOURCES = [
  { name: 'VidFast', url: 'https://vidfast.pro/movie/{id}?autoPlay=true' },
  { name: 'Mapple', url: 'https://mapple.uk/watch/movie/{id}' },
  { name: 'FMovies4U', url: 'https://fmovies4u.com/embed/tmdb-movie-{id}' },
  { name: 'Videasy', url: 'https://player.videasy.net/movie/{id}?autoplay=1&autoplayNextEpisode=true' },
  { name: 'VidSrc ICU', url: 'https://vidsrc.icu/embed/movie/{id}' },
  { name: '2Embed', url: 'https://www.2embed.cc/embed/{id}' },
  { name: 'VidSrc VIP', url: 'https://vidsrc.vip/embed/movie/{id}' },
  { name: 'VidSrc Dev', url: 'https://vidsrc.dev/embed/movie/{id}' },
  { name: 'Embedder', url: 'https://embedder.net/e/movie?tmdb={id}' },
  { name: 'Embed SU', url: 'https://embed.su/embed/movie/{id}' },
  { name: 'MovieKex', url: 'https://moviekex.online/embed/movie/{id}' },
  { name: 'VidSrc CC', url: 'https://vidsrc.cc/v2/embed/movie/{id}' },
  { name: 'MultiEmbed', url: 'https://multiembed.mov/?video_id={id}&tmdb=1' },
  { name: 'AutoEmbed', url: 'https://player.autoembed.cc/embed/movie/{id}' },
];

const WatchMoviePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSource, setSelectedSource] = useState(0);

  useEffect(() => {
    if (id) {
      fetchMovieDetails();
    }
  }, [id]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/movies/${id}`);
      setMovie(response.data);
    } catch (error) {
      console.error('Error fetching movie details:', error);
      toast.error('Failed to load movie');
    }
    setLoading(false);
  };

  const getCurrentSourceUrl = () => {
    return VIDEO_SOURCES[selectedSource].url.replace(/{id}/g, id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <Skeleton className="w-full h-[60vh] bg-white/5 mb-4" />
          <Skeleton className="w-48 h-6 bg-white/5 mb-4" />
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black pt-16 pb-20 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>Movie not found</p>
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
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button & Title */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(`/movie/${id}`)}
            className="glass-effect p-3 rounded-full hover:bg-white/20 transition-all duration-300"
            data-testid="back-button"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'Space Mono, monospace' }}>
              {movie.title}
            </h1>
            {movie.release_date && (
              <p className="text-sm text-gray-400">
                {new Date(movie.release_date).getFullYear()}
              </p>
            )}
          </div>
        </div>

        {/* Video Player */}
        <div className="mb-6">
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-black border border-white/10">
            <iframe
              src={getCurrentSourceUrl()}
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              data-testid="video-player"
            />
          </div>
        </div>

        {/* Source Selector */}
        <div>
          <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
            SELECT SOURCE
          </h2>
          <div className="flex flex-wrap gap-2">
            {VIDEO_SOURCES.map((source, index) => (
              <button
                key={index}
                onClick={() => setSelectedSource(index)}
                className={`glass-effect px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  selectedSource === index
                    ? 'bg-white/20 border border-white/30'
                    : 'hover:bg-white/10 border border-white/10'
                }`}
                data-testid={`source-${index}`}
              >
                {source.name}
              </button>
            ))}
          </div>
        </div>

        {/* Movie Info */}
        {movie.overview && (
          <div className="mt-8">
            <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
              ABOUT
            </h2>
            <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchMoviePage;

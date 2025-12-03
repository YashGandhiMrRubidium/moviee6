import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';
import { Skeleton } from '../components/ui/skeleton';

const VIDEO_SOURCES = [
  { name: 'VidFast', url: 'https://vidfast.pro/tv/{id}/{season}/{episode}?autoPlay=true' },
  { name: 'Mapple', url: 'https://mapple.uk/watch/tv/{id}-{season}-{episode}' },
  { name: 'FMovies4U', url: 'https://fmovies4u.com/embed/tmdb-tv-{id}/{season}/{episode}' },
  { name: 'VidSrc ICU', url: 'https://vidsrc.icu/embed/tv/{id}/{season}/{episode}' },
  { name: 'MovieKex', url: 'https://moviekex.online/embed/tv/{id}/{season}/{episode}' },
  { name: '2Embed', url: 'https://www.2embed.cc/embedtv/{id}&s={season}&e={episode}' },
  { name: 'VidSrc Dev', url: 'https://vidsrc.dev/embed/tv/{id}/{season}/{episode}' },
  { name: 'Embedder', url: 'https://embedder.net/e/series?TMDB={id}&sea={season}&epi={episode}' },
  { name: 'VidSrc VIP', url: 'https://vidsrc.vip/embed/tv/{id}/{season}/{episode}' },
  { name: 'Embed SU', url: 'https://embed.su/embed/tv/{id}/{season}/{episode}' },
  { name: 'MultiEmbed', url: 'https://multiembed.mov/?video_id={id}&tmdb=1&s={season}&e={episode}' },
  { name: 'AutoEmbed', url: 'https://player.autoembed.cc/embed/tv/{id}/{season}/{episode}' },
  { name: 'VidSrc CC', url: 'https://vidsrc.cc/v2/embed/tv/{id}/{season}/{episode}' },
];

const WatchTVShowPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSeason, setSelectedSeason] = useState(1);
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [selectedSource, setSelectedSource] = useState(0);
  const [seasonData, setSeasonData] = useState(null);
  const [loadingSeason, setLoadingSeason] = useState(false);

  useEffect(() => {
    if (id) {
      fetchShowDetails();
    }
  }, [id]);

  useEffect(() => {
    // Get season and episode from URL params
    const season = parseInt(searchParams.get('season')) || 1;
    const episode = parseInt(searchParams.get('episode')) || 1;
    setSelectedSeason(season);
    setSelectedEpisode(episode);
  }, [searchParams]);

  useEffect(() => {
    if (show && selectedSeason) {
      fetchSeasonData(selectedSeason);
    }
  }, [show, selectedSeason]);

  const fetchShowDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/tv/${id}`);
      setShow(response.data);
    } catch (error) {
      console.error('Error fetching TV show details:', error);
      toast.error('Failed to load TV show');
    }
    setLoading(false);
  };

  const fetchSeasonData = async (seasonNumber) => {
    setLoadingSeason(true);
    try {
      const response = await axios.get(`${API}/tv/${id}/season/${seasonNumber}`);
      setSeasonData(response.data);
    } catch (error) {
      console.error('Error fetching season data:', error);
    }
    setLoadingSeason(false);
  };

  const handleSeasonChange = (season) => {
    setSelectedSeason(season);
    setSelectedEpisode(1);
    setSearchParams({ season, episode: 1 });
  };

  const handleEpisodeChange = (episode) => {
    setSelectedEpisode(episode);
    setSearchParams({ season: selectedSeason, episode });
  };

  const getCurrentSourceUrl = () => {
    return VIDEO_SOURCES[selectedSource].url
      .replace(/{id}/g, id)
      .replace(/{season}/g, selectedSeason)
      .replace(/{episode}/g, selectedEpisode);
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

  const seasons = show.seasons?.filter(s => s.season_number > 0) || [];
  const episodes = seasonData?.episodes || [];

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Back Button & Title */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(`/tv/${id}`)}
            className="glass-effect p-3 rounded-full hover:bg-white/20 transition-all duration-300"
            data-testid="back-button"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: 'Space Mono, monospace' }}>
              {show.name}
            </h1>
            <p className="text-sm text-gray-400">
              Season {selectedSeason}, Episode {selectedEpisode}
            </p>
          </div>
        </div>

        {/* Season Selector */}
        <div className="mb-4">
          <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
            SELECT SEASON
          </h2>
          <div className="flex flex-wrap gap-2">
            {seasons.map((season) => (
              <button
                key={season.id}
                onClick={() => handleSeasonChange(season.season_number)}
                className={`glass-effect px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                  selectedSeason === season.season_number
                    ? 'bg-white/20 border border-white/30'
                    : 'hover:bg-white/10 border border-white/10'
                }`}
                data-testid={`season-${season.season_number}`}
              >
                Season {season.season_number}
              </button>
            ))}
          </div>
        </div>

        {/* Episode Selector */}
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
            SELECT EPISODE
          </h2>
          {loadingSeason ? (
            <div className="flex gap-2">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="w-20 h-10 bg-white/5 rounded-full" />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {episodes.map((episode) => (
                <button
                  key={episode.id}
                  onClick={() => handleEpisodeChange(episode.episode_number)}
                  className={`glass-effect px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                    selectedEpisode === episode.episode_number
                      ? 'bg-white/20 border border-white/30'
                      : 'hover:bg-white/10 border border-white/10'
                  }`}
                  data-testid={`episode-${episode.episode_number}`}
                  title={episode.name}
                >
                  Ep {episode.episode_number}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Video Player */}
        <div className="mb-6">
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-black border border-white/10">
            <iframe
              key={`${selectedSeason}-${selectedEpisode}-${selectedSource}`}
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

        {/* Episode Info */}
        {!loadingSeason && episodes.length > 0 && (
          <div className="mt-8">
            {episodes
              .filter(ep => ep.episode_number === selectedEpisode)
              .map(episode => (
                <div key={episode.id}>
                  <h2 className="text-lg font-bold mb-3" style={{ fontFamily: 'Space Mono, monospace' }}>
                    {episode.name}
                  </h2>
                  {episode.overview && (
                    <p className="text-gray-300 leading-relaxed">{episode.overview}</p>
                  )}
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchTVShowPage;

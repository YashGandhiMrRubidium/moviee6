import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import MovieCard from '../components/MovieCard';
import MovieSection from '../components/MovieSection';
import GenreSection from '../components/GenreSection';
import { Skeleton } from '../components/ui/skeleton';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomePage = ({ onMovieClick }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [trending, popular, topRated, nowPlaying, upcoming, genreList] = await Promise.all([
        axios.get(`${API}/movies/trending`),
        axios.get(`${API}/movies/popular`),
        axios.get(`${API}/movies/top-rated`),
        axios.get(`${API}/movies/now-playing`),
        axios.get(`${API}/movies/upcoming`),
        axios.get(`${API}/genres`)
      ]);

      setTrendingMovies(trending.data.results || []);
      setPopularMovies(popular.data.results || []);
      setTopRatedMovies(topRated.data.results || []);
      setNowPlayingMovies(nowPlaying.data.results || []);
      setUpcomingMovies(upcoming.data.results || []);
      setGenres(genreList.data.genres || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pb-20">
      {/* Hero Section */}
      <div className="relative h-[50vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10" />
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4">
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 animate-fade-in tracking-tight"
            style={{ fontFamily: 'Space Mono, monospace' }}
          >
            CINEVIBE
          </h1>
          <p className="text-sm sm:text-base text-gray-400 mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Discover movies. Track favorites. Watch trailers.
          </p>
          <button
            onClick={() => navigate('/search')}
            className="glass-effect px-8 py-3 rounded-full text-white flex items-center gap-2 hover:bg-white/10 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
            data-testid="hero-search-button"
          >
            <Search size={20} />
            <span>Search Movies</span>
          </button>
        </div>
      </div>

      {/* Genres Section */}
      <GenreSection genres={genres} onMovieClick={onMovieClick} />

      {/* Movie Sections */}
      <div className="space-y-8 mt-8">
        <MovieSection 
          title="Trending Now" 
          movies={trendingMovies} 
          loading={loading}
          onMovieClick={onMovieClick}
        />
        
        <MovieSection 
          title="Popular" 
          movies={popularMovies} 
          loading={loading}
          onMovieClick={onMovieClick}
        />
        
        <MovieSection 
          title="Top Rated" 
          movies={topRatedMovies} 
          loading={loading}
          onMovieClick={onMovieClick}
        />
        
        <MovieSection 
          title="Now Playing" 
          movies={nowPlayingMovies} 
          loading={loading}
          onMovieClick={onMovieClick}
        />
        
        <MovieSection 
          title="Coming Soon" 
          movies={upcomingMovies} 
          loading={loading}
          onMovieClick={onMovieClick}
        />
      </div>
    </div>
  );
};

export default HomePage;
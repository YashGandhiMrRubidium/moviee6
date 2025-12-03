import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { API } from '../App';
import MovieCard from '../components/MovieCard';
import TVShowCard from '../components/TVShowCard';
import { Input } from '../components/ui/input';
import { Search, X } from 'lucide-react';
import { Skeleton } from '../components/ui/skeleton';

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [movies, setMovies] = useState([]);
  const [tvShows, setTvShows] = useState([]);
  const [searchType, setSearchType] = useState('all'); // 'all', 'movies', 'tv'
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const searchTimeoutRef = useRef(null);

  useEffect(() => {
    if (initialQuery) {
      searchContent(1, initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    if (query.trim() && query !== initialQuery) {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
      searchTimeoutRef.current = setTimeout(() => {
        searchContent(1, query);
      }, 500);
    } else if (!query.trim()) {
      setMovies([]);
      setTvShows([]);
      setHasMore(false);
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current);
      }
    };
  }, [query, searchType]);

  const searchContent = async (pageNum, searchQuery) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      if (searchType === 'all' || searchType === 'movies') {
        const movieResponse = await axios.get(`${API}/movies/search`, {
          params: { query: searchQuery, page: pageNum }
        });
        const newMovies = movieResponse.data.results || [];
        if (pageNum === 1) {
          setMovies(newMovies);
        } else {
          setMovies(prev => [...prev, ...newMovies]);
        }
      }

      if (searchType === 'all' || searchType === 'tv') {
        const tvResponse = await axios.get(`${API}/tv/search`, {
          params: { query: searchQuery, page: pageNum }
        });
        const newShows = tvResponse.data.results || [];
        if (pageNum === 1) {
          setTvShows(newShows);
        } else {
          setTvShows(prev => [...prev, ...newShows]);
        }
      }
      
      setPage(pageNum);
      setHasMore(false); // Simplified for now
    } catch (error) {
      console.error('Error searching content:', error);
    }
    setLoading(false);
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      searchContent(page + 1, query);
    }
  };

  return (
    <div className="min-h-screen bg-black pb-20 px-4 pt-24">
      <div className="max-w-7xl mx-auto">
        {/* Search Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Space Mono, monospace' }}>
            SEARCH
          </h1>
          
          {/* Search Input */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search for movies & TV shows..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-6 bg-white/5 border-white/10 text-white placeholder:text-gray-500 rounded-2xl focus:border-white/30 focus:ring-2 focus:ring-white/20 transition-all duration-300"
              data-testid="search-input"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                data-testid="clear-search-button"
              >
                <X size={20} />
              </button>
            )}
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setSearchType('all')}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                searchType === 'all'
                  ? 'bg-white/20 border border-white/30'
                  : 'glass-effect hover:bg-white/10 border border-white/10'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSearchType('movies')}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                searchType === 'movies'
                  ? 'bg-white/20 border border-white/30'
                  : 'glass-effect hover:bg-white/10 border border-white/10'
              }`}
            >
              Movies
            </button>
            <button
              onClick={() => setSearchType('tv')}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 ${
                searchType === 'tv'
                  ? 'bg-white/20 border border-white/30'
                  : 'glass-effect hover:bg-white/10 border border-white/10'
              }`}
            >
              TV Shows
            </button>
          </div>
        </div>

        {/* Results */}
        {loading && movies.length === 0 && tvShows.length === 0 ? (
          <div className="movie-grid">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                <Skeleton className="w-full aspect-[2/3] rounded-lg bg-white/5" />
                <Skeleton className="w-3/4 h-4 mt-2 bg-white/5" />
                <Skeleton className="w-1/2 h-3 mt-2 bg-white/5" />
              </div>
            ))}
          </div>
        ) : (movies.length > 0 || tvShows.length > 0) ? (
          <>
            <div className="mb-4 text-gray-400 text-sm">
              Found {movies.length + tvShows.length} results for "{query}"
            </div>
            
            {/* Movies Section */}
            {movies.length > 0 && (searchType === 'all' || searchType === 'movies') && (
              <div className="mb-8">
                {searchType === 'all' && (
                  <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Space Mono, monospace' }}>
                    MOVIES
                  </h2>
                )}
                <div className="movie-grid">
                  {movies.map((movie, index) => (
                    <div 
                      key={`movie-${movie.id}-${index}`}
                      className="animate-fade-in"
                      style={{ animationDelay: `${(index % 12) * 0.05}s` }}
                    >
                      <MovieCard movie={movie} onClick={() => navigate(`/movie/${movie.id}`)} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TV Shows Section */}
            {tvShows.length > 0 && (searchType === 'all' || searchType === 'tv') && (
              <div className="mb-8">
                {searchType === 'all' && (
                  <h2 className="text-xl font-bold mb-4" style={{ fontFamily: 'Space Mono, monospace' }}>
                    TV SHOWS
                  </h2>
                )}
                <div className="movie-grid">
                  {tvShows.map((show, index) => (
                    <div 
                      key={`tv-${show.id}-${index}`}
                      className="animate-fade-in"
                      style={{ animationDelay: `${(index % 12) * 0.05}s` }}
                    >
                      <TVShowCard show={show} onClick={() => navigate(`/tv/${show.id}`)} />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {hasMore && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={loadMore}
                  disabled={loading}
                  className="glass-effect px-8 py-3 rounded-full text-white hover:bg-white/10 transition-all duration-300 disabled:opacity-50"
                  data-testid="load-more-button"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </button>
              </div>
            )}
          </>
        ) : query.trim() ? (
          <div className="text-center py-20 text-gray-500">
            <Search size={48} className="mx-auto mb-4 opacity-30" />
            <p>No results found for "{query}"</p>
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            <Search size={48} className="mx-auto mb-4 opacity-30" />
            <p>Start typing to search for movies & TV shows</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
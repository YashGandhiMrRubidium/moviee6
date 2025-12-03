import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import HeroSlider from '../components/HeroSlider';
import MovieSection from '../components/MovieSection';
import TVShowSection from '../components/TVShowSection';
import AnimeSection from '../components/AnimeSection';
import GenreSection from '../components/GenreSection';

const HomePage = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [trendingShows, setTrendingShows] = useState([]);
  const [popularShows, setPopularShows] = useState([]);
  const [genres, setGenres] = useState([]);
  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [trending, popular, topRated, nowPlaying, upcoming, genreList, trendingTV, popularTV, animeData] = await Promise.all([
        axios.get(`${API}/movies/trending`),
        axios.get(`${API}/movies/popular`),
        axios.get(`${API}/movies/top-rated`),
        axios.get(`${API}/movies/now-playing`),
        axios.get(`${API}/movies/upcoming`),
        axios.get(`${API}/genres`),
        axios.get(`${API}/tv/trending`),
        axios.get(`${API}/tv/popular`),
        axios.get(`${API}/anime/genre?genere=Action&page=1`)
      ]);

      setTrendingMovies(trending.data.results || []);
      setPopularMovies(popular.data.results || []);
      setTopRatedMovies(topRated.data.results || []);
      setNowPlayingMovies(nowPlaying.data.results || []);
      setUpcomingMovies(upcoming.data.results || []);
      setTrendingShows(trendingTV.data.results || []);
      setPopularShows(popularTV.data.results || []);
      setGenres(genreList.data.genres || []);
      setAnimeList(animeData.data?.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pb-20 pt-16">
      {/* Hero Slider */}
      <HeroSlider movies={trendingMovies.slice(0, 5)} />

      {/* Genres Section */}
      <GenreSection genres={genres} />

      {/* Movie & TV Show Sections */}
      <div className="space-y-8 mt-8">
        <MovieSection 
          title="Trending Movies" 
          movies={trendingMovies} 
          loading={loading}
        />
        
        <TVShowSection
          title="Trending TV Shows"
          shows={trendingShows}
          loading={loading}
        />
        
        <MovieSection 
          title="Popular Movies" 
          movies={popularMovies} 
          loading={loading}
        />
        
        <TVShowSection
          title="Popular TV Shows"
          shows={popularShows}
          loading={loading}
        />
        
        <AnimeSection
          title="Anime"
          animes={animeList}
          loading={loading}
        />
        
        <MovieSection 
          title="Top Rated" 
          movies={topRatedMovies} 
          loading={loading}
        />
        
        <MovieSection 
          title="Now Playing" 
          movies={nowPlayingMovies} 
          loading={loading}
        />
        
        <MovieSection 
          title="Coming Soon" 
          movies={upcomingMovies} 
          loading={loading}
        />
      </div>
    </div>
  );
};

export default HomePage;
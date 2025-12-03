import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API } from '../App';
import TVShowSection from '../components/TVShowSection';
import { toast } from 'sonner';

const TVShowsPage = () => {
  const [trendingShows, setTrendingShows] = useState([]);
  const [popularShows, setPopularShows] = useState([]);
  const [topRatedShows, setTopRatedShows] = useState([]);
  const [onTheAirShows, setOnTheAirShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllShows();
  }, []);

  const fetchAllShows = async () => {
    setLoading(true);
    try {
      const [trending, popular, topRated, onTheAir] = await Promise.all([
        axios.get(`${API}/tv/trending`),
        axios.get(`${API}/tv/popular`),
        axios.get(`${API}/tv/top-rated`),
        axios.get(`${API}/tv/on-the-air`),
      ]);

      setTrendingShows(trending.data.results || []);
      setPopularShows(popular.data.results || []);
      setTopRatedShows(topRated.data.results || []);
      setOnTheAirShows(onTheAir.data.results || []);
    } catch (error) {
      console.error('Error fetching TV shows:', error);
      toast.error('Failed to load TV shows');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 
          className="text-3xl sm:text-4xl font-bold mb-8"
          style={{ fontFamily: 'Space Mono, monospace' }}
        >
          TV SHOWS
        </h1>

        <TVShowSection
          title="TRENDING THIS WEEK"
          shows={trendingShows}
          loading={loading}
        />

        <TVShowSection
          title="ON THE AIR"
          shows={onTheAirShows}
          loading={loading}
        />

        <TVShowSection
          title="POPULAR"
          shows={popularShows}
          loading={loading}
        />

        <TVShowSection
          title="TOP RATED"
          shows={topRatedShows}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default TVShowsPage;

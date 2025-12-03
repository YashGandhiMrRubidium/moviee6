import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import FavoritesPage from './pages/FavoritesPage';
import WatchlistPage from './pages/WatchlistPage';
import MovieDetailModal from './components/MovieDetailModal';
import BottomNav from './components/BottomNav';
import { Toaster } from './components/ui/sonner';
import '@/App.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

// Generate a simple user ID for demo purposes
const getUserId = () => {
  let userId = localStorage.getItem('movie_user_id');
  if (!userId) {
    userId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('movie_user_id', userId);
  }
  return userId;
};

export const USER_ID = getUserId();

function AppContent() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const location = useLocation();

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<HomePage onMovieClick={setSelectedMovie} />} />
        <Route path="/search" element={<SearchPage onMovieClick={setSelectedMovie} />} />
        <Route path="/favorites" element={<FavoritesPage onMovieClick={setSelectedMovie} />} />
        <Route path="/watchlist" element={<WatchlistPage onMovieClick={setSelectedMovie} />} />
      </Routes>
      
      <BottomNav />
      
      {selectedMovie && (
        <MovieDetailModal
          movieId={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
      
      <Toaster position="top-center" richColors />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
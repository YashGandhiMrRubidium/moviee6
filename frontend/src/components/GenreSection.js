import React, { useState } from 'react';
import axios from 'axios';
import { API } from '../App';
import MovieCard from './MovieCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';
import { Skeleton } from './ui/skeleton';

const GenreSection = ({ genres, onMovieClick }) => {
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [genreMovies, setGenreMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const fetchGenreMovies = async (genreId, genreName) => {
    setLoading(true);
    setSelectedGenre(genreName);
    setIsOpen(true);
    
    try {
      const response = await axios.get(`${API}/movies/genre/${genreId}`);
      setGenreMovies(response.data.results || []);
    } catch (error) {
      console.error('Error fetching genre movies:', error);
    }
    setLoading(false);
  };

  const closeDialog = () => {
    setIsOpen(false);
    setTimeout(() => {
      setSelectedGenre(null);
      setGenreMovies([]);
    }, 200);
  };

  return (
    <>
      <div className="px-4 py-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-4" style={{ fontFamily: 'Space Mono, monospace' }}>
          GENRES
        </h2>
        <div className="flex flex-wrap gap-3">
          {genres.map((genre) => (
            <button
              key={genre.id}
              onClick={() => fetchGenreMovies(genre.id, genre.name)}
              className="glass-effect px-6 py-2.5 rounded-full text-sm text-white hover:bg-white/10 transition-all duration-300 border border-white/20"
              data-testid={`genre-button-${genre.name.toLowerCase()}`}
            >
              {genre.name}
            </button>
          ))}
        </div>
      </div>

      <Dialog open={isOpen} onOpenChange={closeDialog}>
        <DialogContent className="bg-black border-white/20 text-white max-w-6xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold" style={{ fontFamily: 'Space Mono, monospace' }}>
              {selectedGenre}
            </DialogTitle>
          </DialogHeader>
          <ScrollArea className="h-[70vh] pr-4">
            {loading ? (
              <div className="movie-grid">
                {[...Array(12)].map((_, i) => (
                  <div key={i}>
                    <Skeleton className="w-full aspect-[2/3] rounded-lg bg-white/5" />
                    <Skeleton className="w-3/4 h-4 mt-2 bg-white/5" />
                    <Skeleton className="w-1/2 h-3 mt-2 bg-white/5" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="movie-grid">
                {genreMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onClick={() => {
                      closeDialog();
                      onMovieClick(movie.id);
                    }}
                  />
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default GenreSection;
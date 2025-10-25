import React, { useState, useEffect } from 'react';
import { movieService } from '../services/movieService';

const MovieTest = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await movieService.getAllMovies();
        setMovies(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  if (loading) return <div>Loading movies...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Movies from Firebase:</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {movies.map((movie) => (
          <div key={movie.id} className="border rounded-lg p-4">
            <h3 className="font-semibold">{movie.title}</h3>
            <p className="text-sm text-gray-600">{movie.description}</p>
            <p className="text-sm">Rating: {movie.rating}</p>
            <p className="text-sm">Genre: {Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieTest;


import React, { useState } from 'react';
import { realMovies } from '../data/realMovies';

const TrailerTest = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [testResults, setTestResults] = useState({});

  const testTrailer = async (movie) => {
    setSelectedMovie(movie);
    
    // Test if the trailer URL is accessible
    try {
      const response = await fetch(movie.trailerUrl, { method: 'HEAD' });
      setTestResults(prev => ({
        ...prev,
        [movie.id]: {
          status: response.ok ? 'success' : 'error',
          statusCode: response.status,
          message: response.ok ? 'Trailer accessible' : 'Trailer not accessible'
        }
      }));
    } catch (error) {
      setTestResults(prev => ({
        ...prev,
        [movie.id]: {
          status: 'error',
          message: 'Network error or trailer not available'
        }
      }));
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Trailer Test</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {realMovies.map(movie => (
          <div key={movie.id} className="border rounded-lg p-4">
            <img 
              src={movie.posterImage} 
              alt={movie.title}
              className="w-full h-64 object-cover rounded mb-3"
            />
            <h3 className="font-semibold text-lg mb-2">{movie.title}</h3>
            <p className="text-sm text-gray-600 mb-3">{movie.genre}</p>
            
            <div className="space-y-2">
              <button
                onClick={() => testTrailer(movie)}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Test Trailer
              </button>
              
              <a
                href={movie.trailerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 block text-center"
              >
                Open on YouTube
              </a>
            </div>
            
            {testResults[movie.id] && (
              <div className={`mt-3 p-2 rounded text-sm ${
                testResults[movie.id].status === 'success' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {testResults[movie.id].message}
                {testResults[movie.id].statusCode && (
                  <span className="block text-xs">Status: {testResults[movie.id].statusCode}</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Instructions:</h3>
        <ol className="list-decimal list-inside space-y-1 text-sm">
          <li>Click "Test Trailer" to check if the trailer is accessible</li>
          <li>Click "Open on YouTube" to test the trailer in a new tab</li>
          <li>If trailers show "Video Unavailable", try using a VPN or different network</li>
          <li>Some trailers might be region-restricted</li>
        </ol>
      </div>
    </div>
  );
};

export default TrailerTest;








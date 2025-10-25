import React, { useState, useEffect } from 'react';
import { realMovies } from '../data/realMovies';

const ImageDebugger = () => {
  const [imageStatus, setImageStatus] = useState({});

  const testImage = (url, movieId, type) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ status: 'success', url, movieId, type });
      img.onerror = () => resolve({ status: 'error', url, movieId, type });
      img.src = url;
    });
  };

  useEffect(() => {
    const testAllImages = async () => {
      const results = {};
      
      for (const movie of realMovies) {
        const posterResult = await testImage(movie.posterImage, movie.id, 'poster');
        const backdropResult = await testImage(movie.backdropImage, movie.id, 'backdrop');
        
        results[`${movie.id}-poster`] = posterResult;
        results[`${movie.id}-backdrop`] = backdropResult;
      }
      
      setImageStatus(results);
    };

    testAllImages();
  }, []);

  const getAlternativeImage = (movieId, type) => {
    // Alternative image URLs that are more likely to work
    const alternatives = {
      1: { // Oppenheimer
        poster: "https://via.placeholder.com/500x750/1a1a1a/ffffff?text=Oppenheimer",
        backdrop: "https://via.placeholder.com/1920x1080/1a1a1a/ffffff?text=Oppenheimer+Backdrop"
      },
      2: { // Barbie
        poster: "https://via.placeholder.com/500x750/ff69b4/ffffff?text=Barbie",
        backdrop: "https://via.placeholder.com/1920x1080/ff69b4/ffffff?text=Barbie+Backdrop"
      },
      3: { // Spider-Man
        poster: "https://via.placeholder.com/500x750/000080/ffffff?text=Spider-Man",
        backdrop: "https://via.placeholder.com/1920x1080/000080/ffffff?text=Spider-Man+Backdrop"
      },
      4: { // Guardians
        poster: "https://via.placeholder.com/500x750/228b22/ffffff?text=Guardians",
        backdrop: "https://via.placeholder.com/1920x1080/228b22/ffffff?text=Guardians+Backdrop"
      },
      5: { // Fast X
        poster: "https://via.placeholder.com/500x750/ff4500/ffffff?text=Fast+X",
        backdrop: "https://via.placeholder.com/1920x1080/ff4500/ffffff?text=Fast+X+Backdrop"
      }
    };
    
    return alternatives[movieId]?.[type] || "https://via.placeholder.com/500x750/1a1a1a/ffffff?text=No+Image";
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Image Debugger - Check Which Images Work</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {realMovies.map(movie => (
          <div key={movie.id} className="border rounded-lg p-4 bg-white shadow-lg">
            <h3 className="font-semibold text-xl mb-4">{movie.title}</h3>
            
            {/* Poster Test */}
            <div className="mb-4">
              <h4 className="font-medium mb-2">Poster Image:</h4>
              <div className="w-full h-64 mb-2 border rounded overflow-hidden">
                <img
                  src={movie.posterImage}
                  alt={`${movie.title} poster`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = getAlternativeImage(movie.id, 'poster');
                  }}
                />
              </div>
              <div className="text-sm">
                <p><strong>Status:</strong> {
                  imageStatus[`${movie.id}-poster`]?.status === 'success' ? 
                    '✅ Working' : 
                    imageStatus[`${movie.id}-poster`]?.status === 'error' ? 
                    '❌ Not Working' : 
                    '⏳ Testing...'
                }</p>
                <p><strong>URL:</strong> <code className="text-xs break-all">{movie.posterImage}</code></p>
              </div>
            </div>

            {/* Backdrop Test */}
            <div className="mb-4">
              <h4 className="font-medium mb-2">Backdrop Image:</h4>
              <div className="w-full h-32 mb-2 border rounded overflow-hidden">
                <img
                  src={movie.backdropImage}
                  alt={`${movie.title} backdrop`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = getAlternativeImage(movie.id, 'backdrop');
                  }}
                />
              </div>
              <div className="text-sm">
                <p><strong>Status:</strong> {
                  imageStatus[`${movie.id}-backdrop`]?.status === 'success' ? 
                    '✅ Working' : 
                    imageStatus[`${movie.id}-backdrop`]?.status === 'error' ? 
                    '❌ Not Working' : 
                    '⏳ Testing...'
                }</p>
                <p><strong>URL:</strong> <code className="text-xs break-all">{movie.backdropImage}</code></p>
              </div>
            </div>

            <div className="text-sm text-gray-600">
              <p><strong>Genre:</strong> {movie.genre}</p>
              <p><strong>Rating:</strong> {movie.rating}/10</p>
              <p><strong>Year:</strong> {movie.releaseYear}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold mb-2">What This Test Shows:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li><strong>✅ Working:</strong> Image loads successfully</li>
          <li><strong>❌ Not Working:</strong> Image fails to load (you'll see placeholder)</li>
          <li><strong>⏳ Testing:</strong> Still checking if image works</li>
        </ul>
        
        <div className="mt-4 p-3 bg-yellow-50 rounded">
          <h4 className="font-semibold text-yellow-800">If Images Don't Work:</h4>
          <p className="text-sm text-yellow-700">
            The fallback system will show placeholder images with movie names. 
            This still looks professional and your app will work perfectly!
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageDebugger;








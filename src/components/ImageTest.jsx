import React, { useState } from 'react';
import { realMovies } from '../data/realMovies';
import ImageWithFallback from './ImageWithFallback';

const ImageTest = () => {
  const [testResults, setTestResults] = useState({});

  const testImage = async (movie, imageType) => {
    const key = `${movie.id}-${imageType}`;
    try {
      const response = await fetch(movie[imageType], { method: 'HEAD' });
      setTestResults(prev => ({
        ...prev,
        [key]: {
          status: response.ok ? 'success' : 'error',
          statusCode: response.status,
          message: response.ok ? 'Image accessible' : 'Image not accessible'
        }
      }));
    } catch (error) {
      setTestResults(prev => ({
        ...prev,
        [key]: {
          status: 'error',
          message: 'Network error or image not available'
        }
      }));
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Movie Images Test</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {realMovies.map(movie => (
          <div key={movie.id} className="border rounded-lg p-4 bg-white shadow-lg">
            <h3 className="font-semibold text-xl mb-4">{movie.title}</h3>
            
            {/* Poster Test */}
            <div className="mb-4">
              <h4 className="font-medium mb-2">Poster Image:</h4>
              <div className="w-full h-64 mb-2 border rounded overflow-hidden">
                <ImageWithFallback
                  src={movie.posterImage}
                  alt={`${movie.title} poster`}
                  className="w-full h-full object-cover"
                  fallbackSrc="https://via.placeholder.com/300x450/1a1a1a/ffffff?text=Poster+Not+Found"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => testImage(movie, 'posterImage')}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                >
                  Test Poster
                </button>
                <a
                  href={movie.posterImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                >
                  Open Image
                </a>
              </div>
              {testResults[`${movie.id}-posterImage`] && (
                <div className={`mt-2 p-2 rounded text-sm ${
                  testResults[`${movie.id}-posterImage`].status === 'success' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {testResults[`${movie.id}-posterImage`].message}
                </div>
              )}
            </div>

            {/* Backdrop Test */}
            <div className="mb-4">
              <h4 className="font-medium mb-2">Backdrop Image:</h4>
              <div className="w-full h-32 mb-2 border rounded overflow-hidden">
                <ImageWithFallback
                  src={movie.backdropImage}
                  alt={`${movie.title} backdrop`}
                  className="w-full h-full object-cover"
                  fallbackSrc="https://via.placeholder.com/800x450/1a1a1a/ffffff?text=Backdrop+Not+Found"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => testImage(movie, 'backdropImage')}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                >
                  Test Backdrop
                </button>
                <a
                  href={movie.backdropImage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                >
                  Open Image
                </a>
              </div>
              {testResults[`${movie.id}-backdropImage`] && (
                <div className={`mt-2 p-2 rounded text-sm ${
                  testResults[`${movie.id}-backdropImage`].status === 'success' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {testResults[`${movie.id}-backdropImage`].message}
                </div>
              )}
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
        <h3 className="font-semibold mb-2">Troubleshooting Guide:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Click "Test Poster" and "Test Backdrop" to check if images are accessible</li>
          <li>Click "Open Image" to test the image URL in a new tab</li>
          <li>If images show "Not Found", the URL might be blocked or incorrect</li>
          <li>If you see placeholder images, the fallback system is working</li>
          <li>Check your internet connection and try refreshing the page</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageTest;








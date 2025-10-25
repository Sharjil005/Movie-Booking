import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const MovieRecommendations = ({ userPreferences }) => {
  const [activeTab, setActiveTab] = useState('trending');
  const navigate = useNavigate();

  const recommendations = {
    trending: [
      {
        id: 1,
        title: "Dune: Part Two",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        rating: 8.9,
        genre: "Sci-Fi",
        duration: "2h 46m",
        releaseDate: "2024-03-01",
        matchScore: 95
      },
      {
        id: 2,
        title: "Oppenheimer",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
        rating: 8.7,
        genre: "Biography",
        duration: "3h 0m",
        releaseDate: "2023-07-21",
        matchScore: 88
      },
      {
        id: 3,
        title: "Avatar: The Way of Water",
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        rating: 8.2,
        genre: "Sci-Fi",
        duration: "2h 20m",
        releaseDate: "2022-12-16",
        matchScore: 82
      }
    ],
    personalized: [
      {
        id: 4,
        title: "Interstellar",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        rating: 8.6,
        genre: "Sci-Fi",
        duration: "2h 49m",
        releaseDate: "2014-11-07",
        matchScore: 96
      },
      {
        id: 5,
        title: "Inception",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
        rating: 8.8,
        genre: "Sci-Fi",
        duration: "2h 28m",
        releaseDate: "2010-07-16",
        matchScore: 94
      },
      {
        id: 6,
        title: "The Matrix",
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        rating: 8.7,
        genre: "Sci-Fi",
        duration: "2h 16m",
        releaseDate: "1999-03-31",
        matchScore: 91
      }
    ],
    comingSoon: [
      {
        id: 7,
        title: "Deadpool 3",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        rating: null,
        genre: "Action",
        duration: "2h 30m",
        releaseDate: "2024-07-26",
        matchScore: 78
      },
      {
        id: 8,
        title: "Wicked",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
        rating: null,
        genre: "Musical",
        duration: "2h 45m",
        releaseDate: "2024-11-27",
        matchScore: 65
      },
      {
        id: 9,
        title: "Gladiator 2",
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        rating: null,
        genre: "Action",
        duration: "2h 35m",
        releaseDate: "2024-11-22",
        matchScore: 72
      }
    ]
  };

  const handleBookMovie = (movie) => {
    navigate('/booking-interface', { state: { selectedMovie: movie } });
  };

  const handleAddToWatchlist = (movie) => {
    // Simulate adding to watchlist
    alert(`Added "${movie.title}" to your watchlist!`);
  };

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-yellow-600 bg-yellow-100';
    if (score >= 70) return 'text-orange-600 bg-orange-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Movie Recommendations</h3>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {[
            { id: 'trending', label: 'Trending', icon: 'TrendingUp' },
            { id: 'personalized', label: 'For You', icon: 'Heart' },
            { id: 'comingSoon', label: 'Coming Soon', icon: 'Calendar' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon name={tab.icon} size={16} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {recommendations[activeTab].map((movie) => (
          <div key={movie.id} className="group">
            <div className="relative">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-64 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
              />
              
              {/* Match Score Badge */}
              {movie.matchScore && (
                <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${getMatchScoreColor(movie.matchScore)}`}>
                  {movie.matchScore}% match
                </div>
              )}

              {/* Coming Soon Badge */}
              {!movie.rating && (
                <div className="absolute top-2 right-2 px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                  Coming Soon
                </div>
              )}

              {/* Overlay Actions */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    onClick={() => handleBookMovie(movie)}
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    <Icon name="Ticket" size={16} className="mr-1" />
                    Book Now
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAddToWatchlist(movie)}
                    className="bg-white/90 text-gray-900 hover:bg-white"
                  >
                    <Icon name="Plus" size={16} className="mr-1" />
                    Watchlist
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="font-semibold text-gray-900 mb-1">{movie.title}</h4>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>{movie.genre}</span>
                <span>{movie.duration}</span>
              </div>
              <div className="flex items-center justify-between">
                {movie.rating ? (
                  <div className="flex items-center">
                    <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                    <span className="text-sm font-medium">{movie.rating}</span>
                  </div>
                ) : (
                  <span className="text-sm text-gray-500">Coming Soon</span>
                )}
                <span className="text-sm text-gray-500">{movie.releaseDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Button
          variant="outline"
          onClick={() => navigate('/')}
          className="text-accent border-accent hover:bg-accent hover:text-accent-foreground"
        >
          View All Movies
          <Icon name="ArrowRight" size={16} className="ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default MovieRecommendations;


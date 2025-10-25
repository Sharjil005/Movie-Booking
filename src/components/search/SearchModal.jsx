import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const SearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('movies');
  const navigate = useNavigate();

  // Extended movie database with more movies and images
  const movies = [
    {
      id: 1,
      title: "Dune: Part Two",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      genre: "Sci-Fi, Adventure",
      rating: 8.9,
      duration: "2h 46m",
      year: "2024",
      status: "now-showing"
    },
    {
      id: 2,
      title: "Oppenheimer",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      genre: "Biography, Drama",
      rating: 8.7,
      duration: "3h 0m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 3,
      title: "Avatar: The Way of Water",
      poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
      genre: "Sci-Fi, Adventure",
      rating: 8.2,
      duration: "2h 20m",
      year: "2022",
      status: "now-showing"
    },
    {
      id: 4,
      title: "Spider-Man: Across the Spider-Verse",
      poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
      genre: "Animation, Action",
      rating: 8.6,
      duration: "2h 20m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 5,
      title: "John Wick: Chapter 4",
      poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
      genre: "Action, Thriller",
      rating: 8.0,
      duration: "2h 49m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 6,
      title: "Guardians of the Galaxy Vol. 3",
      poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
      genre: "Action, Adventure",
      rating: 8.1,
      duration: "2h 30m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 7,
      title: "Fast X",
      poster: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=600&fit=crop",
      genre: "Action, Crime",
      rating: 7.2,
      duration: "2h 21m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 8,
      title: "The Super Mario Bros. Movie",
      poster: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=600&fit=crop",
      genre: "Animation, Adventure",
      rating: 7.0,
      duration: "1h 32m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 9,
      title: "Ant-Man and the Wasp: Quantumania",
      poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
      genre: "Action, Adventure",
      rating: 6.1,
      duration: "2h 5m",
      year: "2023",
      status: "now-showing"
    },
    {
      id: 10,
      title: "Black Panther: Wakanda Forever",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      genre: "Action, Adventure",
      rating: 6.7,
      duration: "2h 41m",
      year: "2022",
      status: "now-showing"
    },
    {
      id: 11,
      title: "Top Gun: Maverick",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      genre: "Action, Drama",
      rating: 8.3,
      duration: "2h 11m",
      year: "2022",
      status: "now-showing"
    },
    {
      id: 12,
      title: "The Batman",
      poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
      genre: "Action, Crime",
      rating: 7.8,
      duration: "2h 56m",
      year: "2022",
      status: "now-showing"
    }
  ];

  const theaters = [
    {
      id: 1,
      name: "CineMax Downtown",
      address: "123 Main Street, Downtown",
      city: "New York",
      amenities: ["IMAX", "Dolby Atmos", "Reclining Seats"]
    },
    {
      id: 2,
      name: "Starlight Cinema",
      address: "456 Oak Avenue, Midtown",
      city: "New York",
      amenities: ["Premium Seating", "Full Bar", "Gourmet Concessions"]
    },
    {
      id: 3,
      name: "Metro Multiplex",
      address: "789 Broadway, Theater District",
      city: "New York",
      amenities: ["4DX", "VIP Lounges", "Valet Parking"]
    }
  ];

  useEffect(() => {
    if (searchTerm.length > 2) {
      setIsLoading(true);
      // Simulate search delay
      setTimeout(() => {
        const filteredMovies = movies.filter(movie =>
          movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        const filteredTheaters = theaters.filter(theater =>
          theater.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          theater.city.toLowerCase().includes(searchTerm.toLowerCase())
        );

        setSearchResults({
          movies: filteredMovies,
          theaters: filteredTheaters
        });
        setIsLoading(false);
      }, 300);
    } else {
      setSearchResults({ movies: [], theaters: [] });
    }
  }, [searchTerm]);

  const handleMovieSelect = (movie) => {
    navigate('/booking-interface', { state: { selectedMovie: movie } });
    onClose();
  };

  const handleTheaterSelect = (theater) => {
    navigate('/theater-locations', { state: { selectedTheater: theater } });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">Search</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Icon name="X" size={24} />
            </button>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search movies, theaters, or genres..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-lg text-gray-900 bg-white"
              style={{ color: '#1A1A1A' }}
              autoFocus
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 mt-4 bg-gray-100 p-1 rounded-lg">
            {[
              { id: 'movies', label: 'Movies', icon: 'Film' },
              { id: 'theaters', label: 'Theaters', icon: 'MapPin' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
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

        {/* Results */}
        <div className="p-6 overflow-y-auto max-h-[50vh]">
          {searchTerm.length <= 2 ? (
            <div className="text-center py-12">
              <Icon name="Search" size={48} className="text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Type at least 3 characters to search</p>
            </div>
          ) : isLoading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500">Searching...</p>
            </div>
          ) : activeTab === 'movies' ? (
            <div>
              {searchResults.movies.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="Film" size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No movies found</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.movies.map((movie) => (
                    <div
                      key={movie.id}
                      onClick={() => handleMovieSelect(movie)}
                      className="cursor-pointer bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <img
                        src={movie.poster}
                        alt={movie.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-4">
                        <h3 className="font-semibold text-gray-900 mb-1">{movie.title}</h3>
                        <p className="text-sm text-gray-600 mb-2">{movie.genre}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center">
                            <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                            <span className="text-gray-600">{movie.rating}</span>
                          </div>
                          <span className="text-gray-600">{movie.year}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div>
              {searchResults.theaters.length === 0 ? (
                <div className="text-center py-12">
                  <Icon name="MapPin" size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No theaters found</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {searchResults.theaters.map((theater) => (
                    <div
                      key={theater.id}
                      onClick={() => handleTheaterSelect(theater)}
                      className="cursor-pointer p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <h3 className="font-semibold text-gray-900 mb-1">{theater.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{theater.address}</p>
                      <div className="flex flex-wrap gap-1">
                        {theater.amenities.map((amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              {searchTerm.length > 2 && !isLoading && (
                <>
                  {activeTab === 'movies' 
                    ? `${searchResults.movies.length} movies found`
                    : `${searchResults.theaters.length} theaters found`
                  }
                </>
              )}
            </p>
            <Button
              variant="outline"
              onClick={onClose}
              size="sm"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;


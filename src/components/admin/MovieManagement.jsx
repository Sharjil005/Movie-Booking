import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const MovieManagement = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Dune: Part Two",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1920&h=1080&fit=crop",
      genre: "Sci-Fi, Adventure",
      rating: 8.9,
      duration: "2h 46m",
      releaseDate: "2024-03-01",
      status: "now-showing",
      description: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family."
    },
    {
      id: 2,
      title: "Oppenheimer",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1920&h=1080&fit=crop",
      genre: "Biography, Drama",
      rating: 8.7,
      duration: "3h 0m",
      releaseDate: "2023-07-21",
      status: "now-showing",
      description: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."
    },
    {
      id: 3,
      title: "Avatar: The Way of Water",
      poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=1920&h=1080&fit=crop",
      genre: "Sci-Fi, Adventure",
      rating: 8.2,
      duration: "2h 20m",
      releaseDate: "2022-12-16",
      status: "now-showing",
      description: "Set more than a decade after the events of the first film, Avatar: The Way of Water begins to tell the story of the Sully family."
    },
    {
      id: 4,
      title: "Spider-Man: Across the Spider-Verse",
      poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1920&h=1080&fit=crop",
      genre: "Animation, Action",
      rating: 8.6,
      duration: "2h 20m",
      releaseDate: "2023-06-02",
      status: "now-showing",
      description: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence."
    },
    {
      id: 5,
      title: "John Wick: Chapter 4",
      poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop",
      genre: "Action, Thriller",
      rating: 8.0,
      duration: "2h 49m",
      releaseDate: "2023-03-24",
      status: "now-showing",
      description: "John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy."
    },
    {
      id: 6,
      title: "Guardians of the Galaxy Vol. 3",
      poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
      backdrop: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop",
      genre: "Action, Adventure",
      rating: 8.1,
      duration: "2h 30m",
      releaseDate: "2023-05-05",
      status: "now-showing",
      description: "Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe and one of their own."
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeleteMovie = (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      setMovies(movies.filter(movie => movie.id !== movieId));
    }
  };

  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setShowAddModal(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'now-showing':
        return 'bg-green-100 text-green-800';
      case 'coming-soon':
        return 'bg-blue-100 text-blue-800';
      case 'ended':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Movie Management</h2>
          <p className="text-gray-600">Manage your movie catalog</p>
        </div>
        <Button
          onClick={() => setShowAddModal(true)}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          <Icon name="Plus" size={16} className="mr-2" />
          Add Movie
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 relative">
          <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-gray-900 bg-white"
            style={{ color: '#1A1A1A' }}
          />
        </div>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent">
          <option value="">All Status</option>
          <option value="now-showing">Now Showing</option>
          <option value="coming-soon">Coming Soon</option>
          <option value="ended">Ended</option>
        </select>
      </div>

      {/* Movies Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMovies.map((movie) => (
          <div key={movie.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="relative">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(movie.status)}`}>
                  {movie.status.replace('-', ' ')}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{movie.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{movie.genre}</p>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                  <span className="text-sm font-medium">{movie.rating}</span>
                </div>
                <span className="text-sm text-gray-600">{movie.duration}</span>
              </div>

              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{movie.description}</p>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{movie.releaseDate}</span>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEditMovie(movie)}
                  >
                    <Icon name="Edit" size={16} />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteMovie(movie.id)}
                    className="text-red-600 hover:text-red-700 hover:border-red-300"
                  >
                    <Icon name="Trash2" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Movie Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">
                {editingMovie ? 'Edit Movie' : 'Add New Movie'}
              </h3>
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setEditingMovie(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <Icon name="X" size={24} />
              </button>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Movie Title</label>
                  <input
                    type="text"
                    defaultValue={editingMovie?.title || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent text-gray-900 bg-white"
                    style={{ color: '#1A1A1A' }}
                    placeholder="Enter movie title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Genre</label>
                  <input
                    type="text"
                    defaultValue={editingMovie?.genre || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="e.g., Action, Drama"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                    defaultValue={editingMovie?.rating || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="8.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <input
                    type="text"
                    defaultValue={editingMovie?.duration || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="2h 30m"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Release Date</label>
                  <input
                    type="date"
                    defaultValue={editingMovie?.releaseDate || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  rows={3}
                  defaultValue={editingMovie?.description || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                  placeholder="Enter movie description"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Poster URL</label>
                  <input
                    type="url"
                    defaultValue={editingMovie?.poster || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="https://example.com/poster.jpg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Backdrop URL</label>
                  <input
                    type="url"
                    defaultValue={editingMovie?.backdrop || ''}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="https://example.com/backdrop.jpg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  defaultValue={editingMovie?.status || 'coming-soon'}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="coming-soon">Coming Soon</option>
                  <option value="now-showing">Now Showing</option>
                  <option value="ended">Ended</option>
                </select>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingMovie(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  {editingMovie ? 'Update Movie' : 'Add Movie'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieManagement;


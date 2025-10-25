import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ImageWithFallback from '../../components/ImageWithFallback';
import { getAllMovies, searchMovies } from '../../data/realMovies';

const ViewAllMovies = () => {
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('title');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadMovies = () => {
      try {
        setIsLoading(true);
        const allMovies = getAllMovies();
        setMovies(allMovies);
        setFilteredMovies(allMovies);
      } catch (error) {
        console.error('Error loading movies:', error);
        setMovies([]);
        setFilteredMovies([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovies();
  }, []);

  useEffect(() => {
    let filtered = movies;

    // Filter by search query
    if (searchQuery) {
      filtered = searchMovies(searchQuery);
    }

    // Filter by genre
    if (selectedGenre !== 'All') {
      filtered = filtered.filter(movie => 
        movie.genre.toLowerCase().includes(selectedGenre.toLowerCase())
      );
    }

    // Sort movies
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'rating':
          return b.rating - a.rating;
        case 'year':
          return b.releaseYear - a.releaseYear;
        case 'duration':
          return a.duration.localeCompare(b.duration);
        default:
          return 0;
      }
    });

    setFilteredMovies(filtered);
  }, [movies, searchQuery, selectedGenre, sortBy]);

  const handleMovieClick = (movieId) => {
    navigate('/movie-details', { state: { movieId } });
  };

  const handleBookNow = (movieId) => {
    navigate('/booking-interface', { state: { movieId } });
  };

  const genres = ['All', 'Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'History', 'Thriller'];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading movies...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-accent to-accent/80 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-4">All Movies</h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">
                Discover our complete collection of movies
              </p>
              <div className="flex items-center justify-center space-x-4 text-white/80">
                <Icon name="Film" size={24} />
                <span>{movies.length} Movies Available</span>
              </div>
            </div>
          </div>
        </section>

        {/* Filters and Search */}
        <section className="py-8 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search */}
              <div className="w-full lg:w-1/3">
                <div className="relative">
                  <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>

              {/* Genre Filter */}
              <div className="w-full lg:w-1/4">
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {genres.map(genre => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
              </div>

              {/* Sort By */}
              <div className="w-full lg:w-1/4">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="title">Sort by Title</option>
                  <option value="rating">Sort by Rating</option>
                  <option value="year">Sort by Year</option>
                  <option value="duration">Sort by Duration</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Movies Grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {filteredMovies.length === 0 ? (
              <div className="text-center py-16">
                <Icon name="Film" size={64} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-2xl font-semibold mb-2">No Movies Found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedGenre('All');
                    setSortBy('title');
                  }}
                  variant="outline"
                >
                  Clear Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold">
                    {filteredMovies.length} Movie{filteredMovies.length !== 1 ? 's' : ''} Found
                  </h2>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Grid" size={16} />
                    <span>Grid View</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredMovies.map((movie) => (
                    <div
                      key={movie.id}
                      className="group bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                    >
                      {/* Movie Poster */}
                      <div className="relative aspect-poster overflow-hidden">
                        <ImageWithFallback
                          src={movie.posterImage}
                          alt={`${movie.title} poster`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          fallbackSrc={`https://via.placeholder.com/500x750/1a1a1a/ffffff?text=${encodeURIComponent(movie.title)}`}
                        />
                        
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <div className="flex space-x-2">
                            <Button
                              size="sm"
                              onClick={() => handleMovieClick(movie.id)}
                              className="bg-white text-black hover:bg-white/90"
                            >
                              <Icon name="Eye" size={16} className="mr-2" />
                              View Details
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleBookNow(movie.id)}
                              className="bg-accent text-accent-foreground hover:bg-accent/90"
                            >
                              <Icon name="Ticket" size={16} className="mr-2" />
                              Book Now
                            </Button>
                          </div>
                        </div>

                        {/* Rating Badge */}
                        <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-2 py-1 rounded-full text-sm font-semibold">
                          {movie.rating}/10
                        </div>
                      </div>

                      {/* Movie Info */}
                      <div className="p-4">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2">{movie.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{movie.genre}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{movie.releaseYear}</span>
                          <span>{movie.duration}</span>
                        </div>
                        <div className="flex items-center mt-2">
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <Icon
                                key={i}
                                name="Star"
                                size={14}
                                className={`${
                                  i < Math.floor(movie.rating / 2)
                                    ? 'text-accent fill-current' 
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground ml-2">
                            {movie.reviews.toLocaleString()} reviews
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default ViewAllMovies;








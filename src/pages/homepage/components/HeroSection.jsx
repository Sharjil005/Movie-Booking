import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import { getNowPlayingMovies } from '../../../data/realMovies';

const HeroSection = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroMovies, setHeroMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load real movie data (no API required)
  useEffect(() => {
    const loadHeroMovies = () => {
      try {
        setIsLoading(true);
        const movies = getNowPlayingMovies();
        
        // Format movies for hero section
        const formattedMovies = movies.slice(0, 5).map(movie => ({
          id: movie.id,
          title: movie.title,
          tagline: movie.tagline,
          description: movie.synopsis,
          backdrop: movie.backdropImage,
          rating: movie.rating,
          genre: movie.genre,
          duration: movie.duration,
          releaseDate: movie.releaseYear
        }));
        
        setHeroMovies(formattedMovies);
      } catch (error) {
        console.error('Error loading hero movies:', error);
        // Fallback to first movie
        const movies = getNowPlayingMovies();
        setHeroMovies([movies[0]]);
      } finally {
        setIsLoading(false);
      }
    };

    loadHeroMovies();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroMovies?.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [heroMovies?.length]);

  const handleBookNow = (movieId) => {
    navigate('/booking-interface', { state: { movieId } });
  };

  const handleWatchTrailer = (movieId) => {
    navigate('/movie-details', { state: { movieId } });
  };

  const handleViewAllMovies = () => {
    navigate('/view-all-movies');
  };

  const currentMovie = heroMovies?.[currentSlide];

  // Show loading state
  if (isLoading) {
    return (
      <section className="relative h-screen overflow-hidden bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading movies...</p>
        </div>
      </section>
    );
  }

  // Show error state if no movies
  if (!heroMovies || heroMovies.length === 0) {
    return (
      <section className="relative h-screen overflow-hidden bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Icon name="Film" size={64} color="white" className="mx-auto mb-4" />
          <h2 className="text-white text-2xl mb-2">No Movies Available</h2>
          <p className="text-gray-300">Please check back later</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src={currentMovie?.backdrop}
          alt={currentMovie?.title}
          className="w-full h-full object-cover transition-all duration-1000"
        />
        <div className="absolute inset-0 hero-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>
      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="w-full max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            {/* Movie Info */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2 text-accent">
                <Icon name="Star" size={20} className="fill-current" />
                <span className="font-semibold">{currentMovie?.rating}</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span className="text-sm">{currentMovie?.duration}</span>
              </div>
              <div className="text-muted-foreground text-sm">
                {currentMovie?.genre}
              </div>
            </div>

            {/* Title and Tagline */}
            <h1 className="font-display text-5xl lg:text-7xl font-bold text-white mb-4 text-shadow">
              {currentMovie?.title}
            </h1>
            <p className="text-xl lg:text-2xl text-accent font-medium mb-6 text-shadow">
              {currentMovie?.tagline}
            </p>

            {/* Description */}
            <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-xl">
              {currentMovie?.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                variant="default"
                size="lg"
                iconName="Ticket"
                iconPosition="left"
                onClick={() => handleBookNow(currentMovie?.id)}
                className="bg-accent text-accent-foreground hover:bg-accent/90 cinema-glow font-cta"
              >
                Book Tickets Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Play"
                iconPosition="left"
                onClick={() => handleWatchTrailer(currentMovie?.id)}
                className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
              >
                Watch Trailer
              </Button>
              <Button
                variant="ghost"
                size="lg"
                iconName="Grid"
                iconPosition="left"
                onClick={handleViewAllMovies}
                className="text-white hover:bg-white/10 backdrop-blur-sm"
              >
                View All Movies
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} />
                <span>Now Playing</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} />
                <span>25+ Theaters</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} />
                <span>12.5K Bookings</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-3">
          {heroMovies?.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-accent cinema-glow' :'bg-white/30 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + heroMovies?.length) % heroMovies?.length)}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-cinema"
      >
        <Icon name="ChevronLeft" size={24} />
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % heroMovies?.length)}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-cinema"
      >
        <Icon name="ChevronRight" size={24} />
      </button>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 animate-bounce">
        <div className="flex flex-col items-center text-white/70">
          <span className="text-xs mb-2">Scroll to explore</span>
          <Icon name="ChevronDown" size={20} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import Image from '../../components/AppImage';
import MovieHero from './components/MovieHero';
import MovieInfo from './components/MovieInfo';
import BookingWidget from './components/BookingWidget';
import RelatedMovies from './components/RelatedMovies';
import SocialShare from './components/SocialShare';
import TrailerModal from '../../components/TrailerModal';
import { getMovieById, getAllMovies } from '../../data/realMovies';

const MovieDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showBookingWidget, setShowBookingWidget] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState(null);
  const [movieVideos, setMovieVideos] = useState([]);
  const [movieCredits, setMovieCredits] = useState(null);

  // Real movie data - no API required

  useEffect(() => {
    const loadMovieData = () => {
      try {
        setIsLoading(true);
        
        // Get movie ID from location state or URL params
        const movieId = location?.state?.movieId || 
                       new URLSearchParams(location.search).get('id') || 
                       1;
        
        console.log('Loading movie with ID:', movieId);
        
        // Get movie from real data
        const foundMovie = getMovieById(parseInt(movieId));
        
        if (foundMovie) {
          console.log('Found movie:', foundMovie.title);
          setMovie(foundMovie);
          setTrailerUrl(foundMovie.trailerEmbedUrl);
        } else {
          console.log('Movie not found, using fallback');
          // Fallback to first movie if not found
          const allMovies = getAllMovies();
          setMovie(allMovies[0]);
          setTrailerUrl(allMovies[0].trailerEmbedUrl);
        }
        
      } catch (error) {
        console.error('Error loading movie data:', error);
        // Fallback to first movie
        const allMovies = getAllMovies();
        setMovie(allMovies[0]);
        setTrailerUrl(allMovies[0].trailerEmbedUrl);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovieData();
  }, [location?.state?.movieId, location?.search]);

  const handleBookNow = () => {
    navigate('/booking-interface', { state: { movieId: movie?.id } });
  };

  const handleWatchTrailer = () => {
    if (movie?.trailerEmbedUrl) {
      setShowTrailer(true);
    } else if (movie?.trailerUrl) {
      // Open in new tab as fallback
      window.open(movie.trailerUrl, '_blank');
    } else {
      alert('Trailer not available for this movie');
    }
  };

  const handleShare = (platform) => {
    const shareUrl = window.location.href;
    const shareText = `Check out ${movie?.title} on CineBook Pro!`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, '_blank');
        break;
      default:
        navigator.clipboard.writeText(shareUrl);
        alert('Link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading movie details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Icon name="Film" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Movie Not Found</h2>
            <p className="text-muted-foreground mb-6">The movie you're looking for doesn't exist.</p>
            <Button
              variant="outline"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate('/homepage')}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        {/* Movie Hero Section */}
        <MovieHero movie={movie} onBookNow={handleBookNow} onWatchTrailer={handleWatchTrailer} />
        
        {/* Movie Information */}
        <MovieInfo movie={movie} />
        
        {/* Booking Widget */}
        <BookingWidget 
          movie={movie} 
          isOpen={showBookingWidget}
          onClose={() => setShowBookingWidget(false)}
          onBookNow={handleBookNow}
        />
        
        {/* Related Movies */}
        <RelatedMovies currentMovieId={movie?.id} />
        
        {/* Social Share */}
        <SocialShare movie={movie} onShare={handleShare} />
      </main>
      
      {/* Trailer Modal */}
      <TrailerModal
        isOpen={showTrailer}
        onClose={() => setShowTrailer(false)}
        trailerUrl={trailerUrl}
        movieTitle={movie?.title}
      />
      
      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Icon name="Film" size={16} color="var(--color-accent)" />
                <span className="text-sm text-muted-foreground">CineBook Pro</span>
              </div>
            </div>
            
            <div className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} CineBook Pro. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MovieDetails;


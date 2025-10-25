import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalizedRecommendations = ({ recommendations, onAddToWatchlist, onBookNow }) => {
  const navigate = useNavigate();

  const handleMovieClick = (movieId) => {
    navigate('/movie-details', { state: { movieId } });
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-success';
    if (rating >= 6) return 'text-warning';
    return 'text-muted-foreground';
  };

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Recommended for You</h3>
          <p className="text-sm text-muted-foreground">Based on your viewing history and preferences</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="RefreshCw"
          iconPosition="left"
        >
          Refresh
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations?.map((movie) => (
          <div key={movie?.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg mb-3">
              <Image
                src={movie?.poster}
                alt={movie?.title}
                className="w-full aspect-poster object-cover transition-transform duration-300 group-hover:scale-105"
                onClick={() => handleMovieClick(movie?.id)}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex space-x-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      iconName="Play"
                      iconPosition="left"
                      onClick={() => onBookNow(movie?.id)}
                      className="flex-1"
                    >
                      Book Now
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Plus"
                      onClick={() => onAddToWatchlist(movie?.id)}
                      className="bg-white/20 text-white hover:bg-white/30"
                    />
                  </div>
                </div>
              </div>

              {/* Match Percentage */}
              <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                {movie?.matchPercentage}% Match
              </div>

              {/* Rating */}
              <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium flex items-center space-x-1">
                <Icon name="Star" size={12} color="var(--color-cinema-gold)" />
                <span className={getRatingColor(movie?.rating)}>{movie?.rating}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 
                className="font-medium text-foreground group-hover:text-accent transition-cinema cursor-pointer"
                onClick={() => handleMovieClick(movie?.id)}
              >
                {movie?.title}
              </h4>
              
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <span>{movie?.year}</span>
                <span>•</span>
                <span>{movie?.duration}</span>
                <span>•</span>
                <span>{movie?.genre}</span>
              </div>

              <div className="flex items-center space-x-2">
                {movie?.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2">
                {movie?.description}
              </p>

              {/* Recommendation Reason */}
              <div className="flex items-center space-x-2 text-xs text-accent">
                <Icon name="Target" size={12} />
                <span>{movie?.recommendationReason}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button
          variant="outline"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => navigate('/homepage')}
        >
          Explore More Movies
        </Button>
      </div>
    </div>
  );
};

export default PersonalizedRecommendations;
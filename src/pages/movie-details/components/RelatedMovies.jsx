import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedMovies = ({ movies, onMovieClick }) => {
  return (
    <div className="bg-muted/30 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-display font-bold text-foreground">
            You Might Also Like
          </h2>
          <Button
            variant="outline"
            iconName="ArrowRight"
            iconPosition="right"
            className="hidden md:flex"
          >
            View All Movies
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {movies?.map((movie, index) => (
            <div
              key={index}
              className="movie-card group cursor-pointer"
              onClick={() => onMovieClick(movie)}
            >
              {/* Movie Poster */}
              <div className="relative aspect-poster rounded-lg overflow-hidden mb-4">
                <Image
                  src={movie?.posterImage}
                  alt={`${movie?.title} poster`}
                  className="movie-poster w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-cinema flex items-center justify-center">
                  <div className="text-center space-y-3">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto">
                      <Icon name="Play" size={20} className="ml-0.5" />
                    </div>
                    <p className="text-white text-sm font-medium">Watch Trailer</p>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                  <Icon name="Star" size={12} className="text-accent fill-current" />
                  <span className="text-white text-xs font-medium">{movie?.rating}</span>
                </div>

                {/* New Badge */}
                {movie?.isNew && (
                  <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-bold">
                    NEW
                  </div>
                )}
              </div>

              {/* Movie Info */}
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-cinema line-clamp-2">
                  {movie?.title}
                </h3>
                
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <span>{movie?.releaseYear}</span>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                  <span>{movie?.duration}</span>
                  <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
                  <span className="bg-accent/10 text-accent px-2 py-0.5 rounded text-xs font-medium">
                    {movie?.genre}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{movie?.theaters} theaters</span>
                  </div>
                  <span className="text-sm font-medium text-accent">From ${movie?.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="flex justify-center mt-8 md:hidden">
          <Button
            variant="outline"
            iconName="ArrowRight"
            iconPosition="right"
            fullWidth
            className="max-w-sm"
          >
            View All Movies
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RelatedMovies;
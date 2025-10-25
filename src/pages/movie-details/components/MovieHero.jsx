import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import ImageWithFallback from '../../../components/ImageWithFallback';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MovieHero = ({ movie, onBookNow, onWatchTrailer }) => {
  const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);

  const handleTrailerClick = () => {
    setIsTrailerPlaying(true);
    onWatchTrailer();
  };

  return (
    <div className="relative min-h-[70vh] bg-cinema-dark overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src={movie?.backdropImage}
          alt={`${movie?.title} backdrop`}
          className="w-full h-full object-cover"
          fallbackSrc="https://via.placeholder.com/1920x1080/1a1a1a/ffffff?text=Movie+Backdrop"
        />
        <div className="absolute inset-0 hero-overlay"></div>
      </div>
      {/* Content */}
      <div className="relative z-10 flex items-center min-h-[70vh] px-6 lg:px-12">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Movie Poster */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative group">
                <div className="w-80 aspect-poster rounded-xl overflow-hidden cinema-shadow-lg group-hover:cinema-glow transition-cinema">
                  <ImageWithFallback
                    src={movie?.posterImage}
                    alt={`${movie?.title} poster`}
                    className="w-full h-full object-cover"
                    fallbackSrc="https://via.placeholder.com/500x750/1a1a1a/ffffff?text=Movie+Poster"
                  />
                </div>
                {!isTrailerPlaying && (
                  <button
                    onClick={handleTrailerClick}
                    className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-cinema rounded-xl"
                  >
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center cinema-glow">
                      <Icon name="Play" size={24} className="ml-1" />
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* Movie Info */}
            <div className="lg:col-span-8 text-center lg:text-left">
              <div className="space-y-6">
                {/* Title and Rating */}
                <div>
                  <h1 className="font-display text-4xl lg:text-6xl font-bold text-white mb-4 text-shadow">
                    {movie?.title}
                  </h1>
                  <div className="flex items-center justify-center lg:justify-start space-x-4 mb-4">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={20}
                          className={`${
                            i < Math.floor(movie?.rating)
                              ? 'text-accent fill-current' :'text-gray-400'
                          }`}
                        />
                      ))}
                      <span className="text-white font-semibold ml-2">
                        {movie?.rating}/5
                      </span>
                    </div>
                    <div className="w-px h-6 bg-gray-400"></div>
                    <span className="text-gray-300">{movie?.reviews} reviews</span>
                  </div>
                </div>

                {/* Movie Details */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-gray-300">
                  <span className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} />
                    <span>{movie?.releaseYear}</span>
                  </span>
                  <div className="w-px h-4 bg-gray-400"></div>
                  <span className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} />
                    <span>{movie?.duration}</span>
                  </span>
                  <div className="w-px h-4 bg-gray-400"></div>
                  <span className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium">
                    {movie?.genre}
                  </span>
                  <div className="w-px h-4 bg-gray-400"></div>
                  <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm font-medium">
                    {movie?.rating_certificate}
                  </span>
                </div>

                {/* Synopsis */}
                <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
                  {movie?.synopsis}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                  <Button
                    variant="default"
                    size="lg"
                    iconName="Ticket"
                    iconPosition="left"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 w-full sm:w-auto"
                    onClick={onBookNow}
                  >
                    Book Tickets Now
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Play"
                    iconPosition="left"
                    className="border-white text-white hover:bg-white hover:text-black w-full sm:w-auto"
                    onClick={handleTrailerClick}
                  >
                    Watch Trailer
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="lg"
                    iconName="Heart"
                    className="text-white hover:text-accent hover:bg-accent/10 w-full sm:w-auto"
                  >
                    Add to Wishlist
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieHero;
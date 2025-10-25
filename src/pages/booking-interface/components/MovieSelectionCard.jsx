import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const MovieSelectionCard = ({ movie, isSelected, onSelect }) => {
  return (
    <div 
      className={`relative bg-card rounded-lg overflow-hidden cursor-pointer transition-cinema hover-lift ${
        isSelected ? 'ring-2 ring-accent cinema-glow' : 'cinema-shadow'
      }`}
      onClick={() => onSelect(movie)}
    >
      <div className="aspect-poster relative">
        <Image
          src={movie?.poster}
          alt={movie?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {isSelected && (
          <div className="absolute top-3 right-3 w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <Icon name="Check" size={16} color="var(--color-accent-foreground)" />
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2">
            {movie?.title}
          </h3>
          <div className="flex items-center space-x-2 text-xs text-white/80">
            <span>{movie?.duration}</span>
            <span>•</span>
            <span>{movie?.genre}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieSelectionCard;
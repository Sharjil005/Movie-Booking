import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TheaterLocationCard = ({ theater, isSelected, onSelect, selectedShowtime, onShowtimeSelect }) => {
  return (
    <div 
      className={`bg-card rounded-lg p-6 transition-cinema ${
        isSelected ? 'ring-2 ring-accent cinema-glow' : 'cinema-shadow hover-lift'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-lg mb-2">
            {theater?.name}
          </h3>
          <div className="flex items-center space-x-2 text-muted-foreground text-sm mb-2">
            <Icon name="MapPin" size={16} />
            <span>{theater?.address}</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground text-sm">
            <Icon name="Navigation" size={16} />
            <span>{theater?.distance} away</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={16} color="var(--color-accent)" />
            <span className="text-sm font-medium">{theater?.rating}</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="ExternalLink"
            iconPosition="right"
            className="text-accent hover:text-accent/80"
          >
            View
          </Button>
        </div>
      </div>
      <div className="mb-4">
        <h4 className="font-medium text-foreground mb-3">Available Showtimes</h4>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {theater?.showtimes?.map((showtime) => (
            <button
              key={showtime?.id}
              onClick={() => {
                onSelect(theater);
                onShowtimeSelect(showtime);
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-cinema ${
                selectedShowtime?.id === showtime?.id && isSelected
                  ? 'bg-accent text-accent-foreground'
                  : showtime?.available
                  ? 'bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent'
                  : 'bg-muted/50 text-muted-foreground/50 cursor-not-allowed'
              }`}
              disabled={!showtime?.available}
            >
              {showtime?.time}
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={16} />
            <span>{theater?.capacity} seats</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Zap" size={16} />
            <span>{theater?.amenities?.join(', ')}</span>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Starting from</div>
          <div className="font-semibold text-accent">${theater?.priceRange?.min}</div>
        </div>
      </div>
    </div>
  );
};

export default TheaterLocationCard;
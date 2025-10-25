import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TheaterCard = ({ theater }) => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/booking-interface', { state: { theaterId: theater?.id } });
  };

  const handleGetDirections = () => {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${theater?.coordinates?.lat},${theater?.coordinates?.lng}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <div className="card-cinema group">
      <div className="relative overflow-hidden rounded-lg mb-4">
        <Image
          src={theater?.image}
          alt={theater?.name}
          className="w-full h-48 object-cover movie-poster"
        />
        <div className="absolute top-3 right-3">
          <div className="bg-background/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={14} color="var(--color-accent)" />
              <span className="text-sm font-medium text-foreground">{theater?.rating}</span>
            </div>
          </div>
        </div>
        {theater?.isPremium && (
          <div className="absolute top-3 left-3">
            <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-semibold">
              Premium
            </div>
          </div>
        )}
      </div>
      <div className="space-y-4">
        <div>
          <h3 className="font-display font-bold text-xl text-foreground mb-2">{theater?.name}</h3>
          <div className="flex items-center space-x-2 text-muted-foreground mb-2">
            <Icon name="MapPin" size={16} />
            <span className="text-sm">{theater?.address}</span>
          </div>
          <div className="flex items-center space-x-2 text-muted-foreground">
            <Icon name="Clock" size={16} />
            <span className="text-sm">{theater?.distance} • {theater?.travelTime}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {theater?.amenities?.slice(0, 3)?.map((amenity, index) => (
            <div key={index} className="flex items-center space-x-1 bg-muted px-2 py-1 rounded-full">
              <Icon name={amenity?.icon} size={12} />
              <span className="text-xs font-medium text-muted-foreground">{amenity?.name}</span>
            </div>
          ))}
          {theater?.amenities?.length > 3 && (
            <div className="bg-muted px-2 py-1 rounded-full">
              <span className="text-xs font-medium text-muted-foreground">
                +{theater?.amenities?.length - 3} more
              </span>
            </div>
          )}
        </div>

        {theater?.specialEvents && theater?.specialEvents?.length > 0 && (
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Calendar" size={16} color="var(--color-accent)" />
              <span className="text-sm font-semibold text-accent">Special Events</span>
            </div>
            <p className="text-xs text-muted-foreground">{theater?.specialEvents?.[0]?.name}</p>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">{theater?.screens}</div>
              <div className="text-xs text-muted-foreground">Screens</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">{theater?.totalSeats}</div>
              <div className="text-xs text-muted-foreground">Seats</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Navigation"
              iconPosition="left"
              onClick={handleGetDirections}
            >
              Directions
            </Button>
            <Button
              variant="default"
              size="sm"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={handleBookNow}
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterCard;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ recentMovies, favoriteTheaters, onQuickBook }) => {
  const navigate = useNavigate();

  const quickActionButtons = [
    {
      icon: 'Ticket',
      label: 'Book Tickets',
      description: 'Find and book movie tickets',
      action: () => navigate('/booking-interface'),
      color: 'bg-accent text-accent-foreground'
    },
    {
      icon: 'MapPin',
      label: 'Find Theaters',
      description: 'Locate nearby cinemas',
      action: () => navigate('/theater-locations'),
      color: 'bg-secondary text-secondary-foreground'
    },
    {
      icon: 'Clock',
      label: 'Showtimes',
      description: 'Check movie schedules',
      action: () => navigate('/homepage'),
      color: 'bg-muted text-muted-foreground'
    },
    {
      icon: 'Gift',
      label: 'Rewards',
      description: 'View loyalty benefits',
      action: () => {},
      color: 'bg-success text-success-foreground'
    }
  ];

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <h3 className="text-lg font-semibold text-foreground mb-6">Quick Actions</h3>
      {/* Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {quickActionButtons?.map((action, index) => (
          <button
            key={index}
            onClick={action?.action}
            className={`${action?.color} p-4 rounded-lg hover:opacity-90 transition-cinema group`}
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <Icon 
                name={action?.icon} 
                size={24} 
                className="group-hover:scale-110 transition-transform duration-200"
              />
              <div>
                <div className="font-medium text-sm">{action?.label}</div>
                <div className="text-xs opacity-80">{action?.description}</div>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Recently Viewed Movies */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Recently Viewed</h4>
          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => navigate('/homepage')}
          >
            View All
          </Button>
        </div>
        
        <div className="flex space-x-4 overflow-x-auto scrollbar-hide pb-2">
          {recentMovies?.map((movie) => (
            <div key={movie?.id} className="flex-shrink-0 w-24 group cursor-pointer">
              <div className="relative">
                <Image
                  src={movie?.poster}
                  alt={movie?.title}
                  className="w-24 h-32 object-cover rounded-lg group-hover:scale-105 transition-transform duration-200"
                  onClick={() => navigate('/movie-details', { state: { movieId: movie?.id } })}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-lg transition-colors duration-200 flex items-center justify-center">
                  <Button
                    variant="secondary"
                    size="sm"
                    iconName="Play"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    onClick={() => onQuickBook(movie?.id)}
                  />
                </div>
              </div>
              <p className="text-xs text-center mt-2 text-muted-foreground truncate group-hover:text-foreground transition-cinema">
                {movie?.title}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Favorite Theaters */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-medium text-foreground">Favorite Theaters</h4>
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
            iconPosition="right"
          >
            Manage
          </Button>
        </div>
        
        <div className="space-y-3">
          {favoriteTheaters?.map((theater) => (
            <div key={theater?.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-cinema">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Icon name="MapPin" size={16} color="var(--color-accent)" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{theater?.name}</p>
                  <p className="text-xs text-muted-foreground">{theater?.distance} • {theater?.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={12} color="var(--color-cinema-gold)" />
                  <span className="text-xs text-muted-foreground">{theater?.rating}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                  onClick={() => navigate('/theater-locations', { state: { theaterId: theater?.id } })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;
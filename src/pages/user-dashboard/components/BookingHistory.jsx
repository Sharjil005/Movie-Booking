import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingHistory = ({ bookings, onRebook, onDownloadTicket, onWriteReview }) => {
  const [filter, setFilter] = useState('all');

  const filteredBookings = bookings?.filter(booking => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return new Date(booking.showtime) > new Date();
    if (filter === 'past') return new Date(booking.showtime) < new Date();
    return true;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'text-success';
      case 'cancelled': return 'text-destructive';
      case 'completed': return 'text-muted-foreground';
      default: return 'text-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return 'CheckCircle';
      case 'cancelled': return 'XCircle';
      case 'completed': return 'Clock';
      default: return 'Circle';
    }
  };

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Booking History</h3>
        <div className="flex space-x-2">
          {['all', 'upcoming', 'past']?.map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter(filterType)}
              className={filter === filterType ? 'bg-accent text-accent-foreground' : ''}
            >
              {filterType?.charAt(0)?.toUpperCase() + filterType?.slice(1)}
            </Button>
          ))}
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-hide">
        {filteredBookings?.map((booking) => (
          <div key={booking?.id} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-cinema">
            <Image
              src={booking?.movie?.poster}
              alt={booking?.movie?.title}
              className="w-16 h-20 object-cover rounded"
            />
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground truncate">{booking?.movie?.title}</h4>
              <div className="flex items-center space-x-4 mt-1 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Icon name="Calendar" size={14} />
                  <span>{new Date(booking.showtime)?.toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Clock" size={14} />
                  <span>{new Date(booking.showtime)?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{booking?.theater}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <div className={`flex items-center space-x-1 ${getStatusColor(booking?.status)}`}>
                  <Icon name={getStatusIcon(booking?.status)} size={14} />
                  <span className="text-sm font-medium">{booking?.status?.charAt(0)?.toUpperCase() + booking?.status?.slice(1)}</span>
                </div>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{booking?.seats?.join(', ')}</span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm font-medium text-foreground">${booking?.totalAmount}</span>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              {booking?.status === 'confirmed' && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  onClick={() => onDownloadTicket(booking?.id)}
                >
                  Ticket
                </Button>
              )}
              {booking?.status === 'completed' && !booking?.hasReview && (
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Star"
                  iconPosition="left"
                  onClick={() => onWriteReview(booking?.movie?.id)}
                >
                  Review
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                iconName="RotateCcw"
                iconPosition="left"
                onClick={() => onRebook(booking?.movie?.id)}
              >
                Rebook
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingHistory;
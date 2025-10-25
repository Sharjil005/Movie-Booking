import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BookingWidget = ({ movie }) => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTheater, setSelectedTheater] = useState('');
  const [selectedShowtime, setSelectedShowtime] = useState('');

  // Generate next 7 days
  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date?.setDate(date?.getDate() + i);
      dates?.push({
        value: date?.toISOString()?.split('T')?.[0],
        label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date?.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        })
      });
    }
    return dates;
  };

  const dateOptions = generateDates();

  const theaterOptions = [
    { value: 'cineplex-downtown', label: 'Cineplex Downtown', description: '2.1 km away' },
    { value: 'amc-westfield', label: 'AMC Westfield', description: '3.5 km away' },
    { value: 'regal-plaza', label: 'Regal Plaza', description: '4.2 km away' },
    { value: 'showcase-north', label: 'Showcase North', description: '5.8 km away' }
  ];

  const showtimeOptions = [
    { value: '10:30', label: '10:30 AM', description: 'Regular - $12' },
    { value: '13:45', label: '1:45 PM', description: 'Matinee - $10' },
    { value: '16:20', label: '4:20 PM', description: 'Regular - $12' },
    { value: '19:15', label: '7:15 PM', description: 'Prime - $15' },
    { value: '22:00', label: '10:00 PM', description: 'Late Show - $10' }
  ];

  const handleBookNow = () => {
    if (selectedDate && selectedTheater && selectedShowtime) {
      navigate('/booking-interface', {
        state: {
          movie: movie,
          date: selectedDate,
          theater: selectedTheater,
          showtime: selectedShowtime
        }
      });
    }
  };

  const isBookingReady = selectedDate && selectedTheater && selectedShowtime;

  return (
    <div className="bg-card rounded-lg p-6 cinema-shadow sticky top-24">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
          <Icon name="Ticket" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Book Your Tickets</h3>
          <p className="text-sm text-muted-foreground">Select your preferred showtime</p>
        </div>
      </div>
      <div className="space-y-4">
        {/* Date Selection */}
        <Select
          label="Select Date"
          placeholder="Choose a date"
          options={dateOptions}
          value={selectedDate}
          onChange={setSelectedDate}
          required
        />

        {/* Theater Selection */}
        <Select
          label="Select Theater"
          placeholder="Choose a theater"
          options={theaterOptions}
          value={selectedTheater}
          onChange={setSelectedTheater}
          searchable
          required
          disabled={!selectedDate}
        />

        {/* Showtime Selection */}
        <Select
          label="Select Showtime"
          placeholder="Choose showtime"
          options={showtimeOptions}
          value={selectedShowtime}
          onChange={setSelectedShowtime}
          required
          disabled={!selectedTheater}
        />

        {/* Booking Summary */}
        {isBookingReady && (
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <h4 className="font-medium text-foreground">Booking Summary</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Movie:</span>
                <span className="text-foreground font-medium">{movie?.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date:</span>
                <span className="text-foreground">
                  {dateOptions?.find(d => d?.value === selectedDate)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Theater:</span>
                <span className="text-foreground">
                  {theaterOptions?.find(t => t?.value === selectedTheater)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Showtime:</span>
                <span className="text-foreground">
                  {showtimeOptions?.find(s => s?.value === selectedShowtime)?.label}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Book Now Button */}
        <Button
          variant="default"
          size="lg"
          fullWidth
          iconName="ArrowRight"
          iconPosition="right"
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          onClick={handleBookNow}
          disabled={!isBookingReady}
        >
          {isBookingReady ? 'Continue to Seat Selection' : 'Select Date & Theater'}
        </Button>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Heart"
            iconPosition="left"
            fullWidth
          >
            Wishlist
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Bell"
            iconPosition="left"
            fullWidth
          >
            Notify Me
          </Button>
        </div>
      </div>
      {/* Popular Times */}
      <div className="border-t border-border pt-6 mt-6">
        <h4 className="font-medium text-foreground mb-3">Popular Times</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weekend Evenings</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-red-500 font-medium">Busy</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Weekday Matinee</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-green-500 font-medium">Available</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Late Shows</span>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span className="text-yellow-600 font-medium">Moderate</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingWidget;
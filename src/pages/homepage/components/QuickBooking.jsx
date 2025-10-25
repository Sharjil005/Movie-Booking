import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const QuickBooking = () => {
  const navigate = useNavigate();
  const [selectedMovie, setSelectedMovie] = useState('');
  const [selectedTheater, setSelectedTheater] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const quickBookingMovies = [
    { value: '1', label: 'Dune: Part Two' },
    { value: '2', label: 'Oppenheimer' },
    { value: '3', label: 'Spider-Man: Across the Spider-Verse' },
    { value: '4', label: 'Avatar: The Way of Water' },
    { value: '5', label: 'Top Gun: Maverick' }
  ];

  const theaterOptions = [
    { value: 'downtown', label: 'Grand Plaza IMAX - Downtown' },
    { value: 'westfield', label: 'Westfield Luxury Cinema - Mall' },
    { value: 'suburban', label: 'Suburban Movie House - Residential' },
    { value: 'plaza', label: 'Cinema Plaza - City Center' }
  ];

  const timeSlots = [
    { value: '10:30', label: '10:30 AM' },
    { value: '13:15', label: '1:15 PM' },
    { value: '16:00', label: '4:00 PM' },
    { value: '18:45', label: '6:45 PM' },
    { value: '21:30', label: '9:30 PM' }
  ];

  const recentBookings = [
    {
      id: 1,
      movie: "The Batman",
      theater: "Grand Plaza IMAX",
      date: "2024-10-05",
      time: "7:30 PM",
      poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=150&fit=crop"
    },
    {
      id: 2,
      movie: "Dune: Part Two",
      theater: "Westfield Luxury",
      date: "2024-09-28",
      time: "4:00 PM",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=100&h=150&fit=crop"
    },
    {
      id: 3,
      movie: "Oppenheimer",
      theater: "Cinema Plaza",
      date: "2024-09-15",
      time: "2:15 PM",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=100&h=150&fit=crop"
    }
  ];

  // Generate date options for next 7 days
  const getDateOptions = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date?.setDate(date?.getDate() + i);
      const value = date?.toISOString()?.split('T')?.[0];
      const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : date?.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
      dates?.push({ value, label });
    }
    return dates;
  };

  const dateOptions = getDateOptions();

  const handleQuickBook = () => {
    if (selectedMovie && selectedTheater && selectedDate && selectedTime) {
      navigate('/booking-interface', {
        state: {
          movieId: selectedMovie,
          theaterId: selectedTheater,
          date: selectedDate,
          time: selectedTime
        }
      });
    }
  };

  const handleRebookRecent = (booking) => {
    navigate('/booking-interface', {
      state: {
        movieId: booking?.id,
        rebooking: true
      }
    });
  };

  const isBookingComplete = selectedMovie && selectedTheater && selectedDate && selectedTime;

  return (
    <section className="py-16 bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Quick Booking Form */}
          <div>
            <div className="mb-8">
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
                Quick Booking
              </h2>
              <p className="text-lg text-muted-foreground">
                Skip the browsing and book your favorite movie in seconds
              </p>
            </div>

            <div className="card-cinema p-8">
              <div className="space-y-6">
                {/* Movie Selection */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Choose Movie
                  </label>
                  <Select
                    placeholder="Select a movie"
                    options={quickBookingMovies}
                    value={selectedMovie}
                    onChange={setSelectedMovie}
                    searchable
                  />
                </div>

                {/* Theater Selection */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Choose Theater
                  </label>
                  <Select
                    placeholder="Select theater location"
                    options={theaterOptions}
                    value={selectedTheater}
                    onChange={setSelectedTheater}
                    searchable
                  />
                </div>

                {/* Date and Time Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Date
                    </label>
                    <Select
                      placeholder="Select date"
                      options={dateOptions}
                      value={selectedDate}
                      onChange={setSelectedDate}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Show Time
                    </label>
                    <Select
                      placeholder="Select time"
                      options={timeSlots}
                      value={selectedTime}
                      onChange={setSelectedTime}
                      disabled={!selectedDate}
                    />
                  </div>
                </div>

                {/* Booking Summary */}
                {isBookingComplete && (
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="CheckCircle" size={16} className="mr-2 text-accent" />
                      Booking Summary
                    </h4>
                    <div className="text-sm space-y-1 text-muted-foreground">
                      <div>Movie: <span className="text-foreground font-medium">
                        {quickBookingMovies?.find(m => m?.value === selectedMovie)?.label}
                      </span></div>
                      <div>Theater: <span className="text-foreground font-medium">
                        {theaterOptions?.find(t => t?.value === selectedTheater)?.label}
                      </span></div>
                      <div>Date & Time: <span className="text-foreground font-medium">
                        {dateOptions?.find(d => d?.value === selectedDate)?.label} at {timeSlots?.find(t => t?.value === selectedTime)?.label}
                      </span></div>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <Button
                  variant="default"
                  size="lg"
                  fullWidth
                  iconName="Ticket"
                  iconPosition="left"
                  onClick={handleQuickBook}
                  disabled={!isBookingComplete}
                  className="bg-accent text-accent-foreground hover:bg-accent/90 cinema-glow"
                >
                  {isBookingComplete ? 'Proceed to Seat Selection' : 'Complete Selection to Book'}
                </Button>
              </div>
            </div>
          </div>

          {/* Recent Bookings & Quick Actions */}
          <div>
            <div className="mb-8">
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                Recent Bookings
              </h3>
              <p className="text-muted-foreground">
                Quickly rebook your favorite movies
              </p>
            </div>

            <div className="space-y-4">
              {recentBookings?.map((booking) => (
                <div key={booking?.id} className="card-cinema p-4">
                  <div className="flex items-center space-x-4">
                    {/* Movie Poster */}
                    <div className="w-16 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={booking?.poster}
                        alt={booking?.movie}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Booking Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">
                        {booking?.movie}
                      </h4>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div className="flex items-center space-x-1">
                          <Icon name="MapPin" size={12} />
                          <span>{booking?.theater}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Calendar" size={12} />
                          <span>{new Date(booking.date)?.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{booking?.time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Rebook Button */}
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="RotateCcw"
                      onClick={() => handleRebookRecent(booking)}
                    >
                      Rebook
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                iconName="User"
                iconPosition="left"
                onClick={() => navigate('/user-dashboard')}
                className="justify-start"
              >
                My Bookings
              </Button>
              <Button
                variant="outline"
                iconName="MapPin"
                iconPosition="left"
                onClick={() => navigate('/theater-locations')}
                className="justify-start"
              >
                Find Theaters
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickBooking;
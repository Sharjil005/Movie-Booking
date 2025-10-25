import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SeatMap from '../../components/booking/SeatMap';
import BookingSummary from '../../components/booking/BookingSummary';
import PaymentForm from '../../components/booking/PaymentForm';
import BookingSuccess from '../../components/booking/BookingSuccess';
import { getAllMovies } from '../../data/realMovies';

const BookingInterface = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);
  const navigate = useNavigate();

  const steps = ['Select Movie', 'Choose Theater', 'Pick Seats', 'Payment', 'Confirmation'];

  // Get all movies from real data
  const movies = getAllMovies().map(movie => ({
    id: movie.id,
    title: movie.title,
    poster: movie.posterImage,
    backdrop: movie.backdropImage,
    duration: movie.duration,
    genre: movie.genre,
    rating: movie.rating,
    description: movie.synopsis
  }));

  // Mock data for theaters
  const theaters = [
    {
      id: 1,
      name: "CineMax Downtown",
      address: "123 Main Street, Downtown",
      distance: "0.8 miles",
      rating: 4.5,
      amenities: ["IMAX", "Dolby Atmos", "Reclining Seats"]
    },
    {
      id: 2,
      name: "Starlight Cinema",
      address: "456 Oak Avenue, Midtown",
      distance: "1.2 miles",
      rating: 4.3,
      amenities: ["Premium Seating", "Full Bar", "Gourmet Concessions"]
    },
    {
      id: 3,
      name: "Metro Multiplex",
      address: "789 Broadway, Theater District",
      distance: "2.1 miles",
      rating: 4.7,
      amenities: ["4DX", "VIP Lounges", "Valet Parking"]
    }
  ];

  // Mock booked seats
  const bookedSeats = ['A1', 'A2', 'B5', 'C3', 'D7', 'E1', 'F4', 'G6', 'H2', 'I8', 'J3'];

  useEffect(() => {
    // Initialize with first movie and theater for demo
    if (!selectedMovie) {
      setSelectedMovie(movies[0]);
    }
    if (!selectedTheater) {
      setSelectedTheater(theaters[0]);
    }
    if (!selectedShowtime) {
      setSelectedShowtime({
        date: "2024-01-15",
        time: "7:30 PM"
      });
    }
  }, []);

  const handleSeatSelect = (seatId) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(seat => seat !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleProceedToPayment = () => {
    setCurrentStep(3);
  };

  const handlePaymentSuccess = (paymentDetails) => {
    const totalAmount = (selectedSeats.length * 12.99) + 2.50;
    setBookingDetails({
      ...paymentDetails,
      movie: selectedMovie,
      theater: selectedTheater,
      showtime: selectedShowtime,
      selectedSeats: selectedSeats,
      totalAmount: totalAmount
    });
    setCurrentStep(4);
  };

  const handleBackToSeats = () => {
    setCurrentStep(2);
  };

  const handleBackToSummary = () => {
    setCurrentStep(2);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="bg-white rounded-xl p-8 shadow-sm border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Your Movie</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {movies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => {
                    setSelectedMovie(movie);
                    setCurrentStep(1);
                  }}
                  className={`cursor-pointer rounded-lg overflow-hidden shadow-sm border-2 transition-all ${
                    selectedMovie?.id === movie.id
                      ? 'border-accent shadow-lg'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">{movie.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{movie.genre}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                        <span className="text-sm text-gray-600">{movie.rating}</span>
                      </div>
                      <span className="text-sm text-gray-600">{movie.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="bg-white rounded-xl p-8 shadow-sm border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Theater</h2>
            <div className="space-y-4">
              {theaters.map((theater) => (
                <div
                  key={theater.id}
                  onClick={() => {
                    setSelectedTheater(theater);
                    setCurrentStep(2);
                  }}
                  className={`cursor-pointer p-6 rounded-lg border-2 transition-all ${
                    selectedTheater?.id === theater.id
                      ? 'border-accent bg-accent/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{theater.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{theater.address}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>{theater.distance}</span>
                        <div className="flex items-center">
                          <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                          <span>{theater.rating}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600 mb-2">Amenities:</div>
                      <div className="flex flex-wrap gap-1">
                        {theater.amenities.map((amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <SeatMap
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                bookedSeats={bookedSeats}
              />
            </div>
            <div className="lg:col-span-1">
              <BookingSummary
                movie={selectedMovie}
                theater={selectedTheater}
                showtime={selectedShowtime}
                selectedSeats={selectedSeats}
                onProceedToPayment={handleProceedToPayment}
                onBackToSeats={handleBackToSeats}
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <PaymentForm
                bookingDetails={{
                  movie: selectedMovie,
                  theater: selectedTheater,
                  showtime: selectedShowtime,
                  selectedSeats: selectedSeats,
                  totalAmount: (selectedSeats.length * 12.99) + 2.50
                }}
                onPaymentSuccess={handlePaymentSuccess}
                onBackToSummary={handleBackToSummary}
              />
            </div>
            <div className="lg:col-span-1">
              <BookingSummary
                movie={selectedMovie}
                theater={selectedTheater}
                showtime={selectedShowtime}
                selectedSeats={selectedSeats}
                onProceedToPayment={handleProceedToPayment}
                onBackToSeats={handleBackToSeats}
              />
            </div>
          </div>
        );

      case 4:
        return (
          <div className="max-w-2xl mx-auto">
            <BookingSuccess bookingDetails={bookingDetails} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Book Your Movie Experience</h1>
            <p className="text-muted-foreground">
              Select your movie, choose your theater, pick your seats, and enjoy the show!
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      index <= currentStep
                        ? 'bg-accent text-accent-foreground'
                        : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <span
                    className={`ml-2 text-sm font-medium ${
                      index <= currentStep ? 'text-accent' : 'text-gray-600'
                    }`}
                  >
                    {step}
                  </span>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-16 h-0.5 mx-4 ${
                        index < currentStep ? 'bg-accent' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          {renderStepContent()}

          {/* Navigation */}
          {currentStep < 4 && (
            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                disabled={currentStep === 0}
              >
                <Icon name="ArrowLeft" size={16} className="mr-2" />
                Previous
              </Button>
              
              {currentStep < 2 && (
                <Button
                  onClick={() => setCurrentStep(currentStep + 1)}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Next
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </Button>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BookingInterface;
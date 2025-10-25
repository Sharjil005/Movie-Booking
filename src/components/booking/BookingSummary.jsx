import React from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const BookingSummary = ({ 
  movie, 
  theater, 
  showtime, 
  selectedSeats, 
  onProceedToPayment,
  onBackToSeats 
}) => {
  const ticketPrice = 12.99;
  const serviceFee = 2.50;
  const totalAmount = (selectedSeats.length * ticketPrice) + serviceFee;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Booking Summary</h3>
      
      {/* Movie Info */}
      <div className="space-y-4">
        <div className="flex items-start space-x-4">
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-16 h-24 object-cover rounded-lg"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{movie.title}</h4>
            <p className="text-sm text-gray-600">{movie.genre}</p>
            <div className="flex items-center mt-1">
              <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
              <span className="text-sm text-gray-600">{movie.rating}</span>
            </div>
          </div>
        </div>

        {/* Show Details */}
        <div className="space-y-3 pt-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="MapPin" size={16} className="text-gray-400" />
              <span className="text-sm text-gray-600">Theater</span>
            </div>
            <span className="text-sm font-medium text-gray-900">{theater.name}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={16} className="text-gray-400" />
              <span className="text-sm text-gray-600">Date</span>
            </div>
            <span className="text-sm font-medium text-gray-900">{showtime.date}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={16} className="text-gray-400" />
              <span className="text-sm text-gray-600">Time</span>
            </div>
            <span className="text-sm font-medium text-gray-900">{showtime.time}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Ticket" size={16} className="text-gray-400" />
              <span className="text-sm text-gray-600">Seats</span>
            </div>
            <span className="text-sm font-medium text-gray-900">
              {selectedSeats.join(', ')}
            </span>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="pt-4 border-t space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {selectedSeats.length} × Ticket (${ticketPrice})
            </span>
            <span className="text-sm font-medium text-gray-900">
              ${(selectedSeats.length * ticketPrice).toFixed(2)}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Service Fee</span>
            <span className="text-sm font-medium text-gray-900">
              ${serviceFee.toFixed(2)}
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="font-semibold text-gray-900">Total</span>
            <span className="font-bold text-lg text-gray-900">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 space-y-3">
          <Button
            onClick={onProceedToPayment}
            disabled={selectedSeats.length === 0}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90 cinema-glow"
          >
            <Icon name="CreditCard" size={16} className="mr-2" />
            Proceed to Payment
          </Button>
          
          <Button
            variant="outline"
            onClick={onBackToSeats}
            className="w-full"
          >
            <Icon name="ArrowLeft" size={16} className="mr-2" />
            Back to Seat Selection
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;


import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const BookingSuccess = ({ bookingDetails }) => {
  const navigate = useNavigate();

  const handleDownloadTicket = () => {
    // Simulate ticket download
    alert('Ticket downloaded successfully!');
  };

  const handleShareBooking = () => {
    // Simulate sharing functionality
    if (navigator.share) {
      navigator.share({
        title: 'Movie Booking Confirmation',
        text: `I just booked tickets for ${bookingDetails.movie.title} at ${bookingDetails.theater.name}!`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`Movie: ${bookingDetails.movie.title}\nTheater: ${bookingDetails.theater.name}\nDate: ${bookingDetails.showtime.date}\nTime: ${bookingDetails.showtime.time}\nSeats: ${bookingDetails.selectedSeats.join(', ')}`);
      alert('Booking details copied to clipboard!');
    }
  };

  return (
    <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
      {/* Success Icon */}
      <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Icon name="CheckCircle" size={40} color="#10B981" />
      </div>

      {/* Success Message */}
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
      <p className="text-gray-600 mb-8">
        Your tickets have been successfully booked. You'll receive a confirmation email shortly.
      </p>

      {/* Booking Details */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
        <h3 className="font-semibold text-gray-900 mb-4">Booking Details</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Booking ID</span>
            <span className="text-sm font-medium text-gray-900">{bookingDetails.bookingId}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Movie</span>
            <span className="text-sm font-medium text-gray-900">{bookingDetails.movie.title}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Theater</span>
            <span className="text-sm font-medium text-gray-900">{bookingDetails.theater.name}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Date & Time</span>
            <span className="text-sm font-medium text-gray-900">
              {bookingDetails.showtime.date} at {bookingDetails.showtime.time}
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Seats</span>
            <span className="text-sm font-medium text-gray-900">
              {bookingDetails.selectedSeats.join(', ')}
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t">
            <span className="text-sm font-medium text-gray-900">Total Paid</span>
            <span className="text-lg font-bold text-gray-900">
              ${bookingDetails.totalAmount.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          onClick={handleDownloadTicket}
          className="w-full bg-accent text-accent-foreground hover:bg-accent/90 cinema-glow"
        >
          <Icon name="Download" size={16} className="mr-2" />
          Download Ticket
        </Button>
        
        <Button
          variant="outline"
          onClick={handleShareBooking}
          className="w-full"
        >
          <Icon name="Share" size={16} className="mr-2" />
          Share Booking
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => navigate('/user-dashboard')}
          className="w-full"
        >
          <Icon name="User" size={16} className="mr-2" />
          Go to Dashboard
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="w-full"
        >
          <Icon name="Home" size={16} className="mr-2" />
          Back to Home
        </Button>
      </div>

      {/* Important Notice */}
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start">
          <Icon name="AlertTriangle" size={20} className="text-yellow-600 mr-2 mt-0.5" />
          <div className="text-left">
            <h5 className="font-medium text-yellow-800 mb-1">Important</h5>
            <p className="text-sm text-yellow-700">
              Please arrive at the theater at least 15 minutes before the showtime. 
              Bring a valid ID and your booking confirmation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;


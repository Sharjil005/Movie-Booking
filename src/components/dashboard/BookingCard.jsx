import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from '../ui/Button';

const BookingCard = ({ booking, onCancel, onReschedule, onDownload }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canCancel = booking.status === 'confirmed' && 
    new Date(booking.showtime.date + ' ' + booking.showtime.time) > new Date();

  const canReschedule = booking.status === 'confirmed' && 
    new Date(booking.showtime.date + ' ' + booking.showtime.time) > new Date();

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src={booking.movie.poster}
              alt={booking.movie.title}
              className="w-16 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {booking.movie.title}
              </h3>
              <p className="text-sm text-gray-600 mb-2">{booking.movie.genre}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Icon name="MapPin" size={16} className="mr-1" />
                  <span>{booking.theater.name}</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Calendar" size={16} className="mr-1" />
                  <span>{booking.showtime.date}</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Clock" size={16} className="mr-1" />
                  <span>{booking.showtime.time}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div>
                <span className="text-sm text-gray-600">Booking ID</span>
                <p className="font-medium text-gray-900">{booking.bookingId}</p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Seats</span>
                <p className="font-medium text-gray-900">
                  {booking.selectedSeats.join(', ')}
                </p>
              </div>
              <div>
                <span className="text-sm text-gray-600">Total</span>
                <p className="font-medium text-gray-900">${booking.totalAmount.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </span>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-gray-600 hover:text-gray-900"
              >
                <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Booking Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="text-gray-900">{booking.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking Date:</span>
                  <span className="text-gray-900">{booking.bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Theater Address:</span>
                  <span className="text-gray-900">{booking.theater.address}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Movie Duration:</span>
                  <span className="text-gray-900">{booking.movie.duration}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 mb-3">Actions</h4>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDownload(booking)}
                  className="w-full justify-start"
                >
                  <Icon name="Download" size={16} className="mr-2" />
                  Download Ticket
                </Button>
                
                {canReschedule && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onReschedule(booking)}
                    className="w-full justify-start"
                  >
                    <Icon name="Calendar" size={16} className="mr-2" />
                    Reschedule
                  </Button>
                )}
                
                {canCancel && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onCancel(booking)}
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:border-red-300"
                  >
                    <Icon name="X" size={16} className="mr-2" />
                    Cancel Booking
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingCard;


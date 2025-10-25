import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const BookingSummary = ({ 
  selectedMovie, 
  selectedTheater, 
  selectedShowtime, 
  selectedSeats, 
  onAddConcessions,
  onProceedToPayment,
  isLoading 
}) => {
  const calculateTotal = () => {
    const seatTotal = selectedSeats?.reduce((sum, seat) => sum + seat?.price, 0);
    const convenienceFee = 2.50;
    const tax = (seatTotal + convenienceFee) * 0.08;
    return {
      subtotal: seatTotal,
      convenienceFee,
      tax,
      total: seatTotal + convenienceFee + tax
    };
  };

  const pricing = calculateTotal();

  if (!selectedMovie || !selectedTheater || !selectedShowtime || selectedSeats?.length === 0) {
    return (
      <div className="bg-card rounded-lg p-6 cinema-shadow">
        <div className="text-center py-8">
          <Icon name="Ticket" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h3 className="font-semibold text-foreground mb-2">Complete Your Selection</h3>
          <p className="text-muted-foreground text-sm">
            Choose a movie, theater, showtime, and seats to see your booking summary
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg cinema-shadow overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-cinema p-6 text-white">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-24 rounded-lg overflow-hidden flex-shrink-0">
            <Image
              src={selectedMovie?.poster}
              alt={selectedMovie?.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-1">{selectedMovie?.title}</h3>
            <div className="text-sm text-white/80 space-y-1">
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} />
                <span>{selectedTheater?.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={14} />
                <span>{selectedShowtime?.date} at {selectedShowtime?.time}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} />
                <span>{selectedMovie?.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Selected Seats */}
        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3">Selected Seats</h4>
          <div className="space-y-2">
            {selectedSeats?.map((seat) => (
              <div key={seat?.id} className="flex items-center justify-between py-2 px-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-accent rounded flex items-center justify-center">
                    <span className="text-xs font-medium text-accent-foreground">
                      {seat?.row}{seat?.number}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">{seat?.section} Section</div>
                    <div className="text-xs text-muted-foreground">
                      Row {seat?.row}, Seat {seat?.number}
                    </div>
                  </div>
                </div>
                <div className="font-semibold text-accent">${seat?.price}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-foreground">Concessions</h4>
            <Button
              variant="ghost"
              size="sm"
              iconName="Plus"
              iconPosition="left"
              onClick={onAddConcessions}
              className="text-accent hover:text-accent/80"
            >
              Add
            </Button>
          </div>
          <div className="text-sm text-muted-foreground bg-muted/30 rounded-lg p-3 text-center">
            No concessions added. Add popcorn, drinks, and snacks to enhance your experience!
          </div>
        </div>

        {/* Pricing Breakdown */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Tickets ({selectedSeats?.length} × seats)
            </span>
            <span className="font-medium">${pricing?.subtotal?.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Convenience Fee</span>
            <span className="font-medium">${pricing?.convenienceFee?.toFixed(2)}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span className="font-medium">${pricing?.tax?.toFixed(2)}</span>
          </div>
          
          <div className="border-t border-border pt-3">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-foreground">Total</span>
              <span className="font-bold text-xl text-accent">${pricing?.total?.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="default"
            fullWidth
            size="lg"
            loading={isLoading}
            onClick={onProceedToPayment}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            Proceed to Payment
          </Button>
          
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Icon name="Shield" size={12} />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="RefreshCw" size={12} />
              <span>Free Cancellation</span>
            </div>
          </div>
        </div>

        {/* Booking Timer */}
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2 text-warning text-sm">
            <Icon name="Clock" size={16} />
            <span className="font-medium">
              Complete booking in 14:32 to secure your seats
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
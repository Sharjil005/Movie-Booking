import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SeatSelectionGrid = ({ theater, showtime, selectedSeats, onSeatSelect, maxSeats = 8 }) => {
  const [seatLayout, setSeatLayout] = useState([]);

  useEffect(() => {
    // Generate seat layout based on theater configuration
    const generateSeatLayout = () => {
      const sections = [
        { name: 'Premium', rows: 3, seatsPerRow: 12, startRow: 'A', price: 25 },
        { name: 'Standard', rows: 8, seatsPerRow: 14, startRow: 'D', price: 18 },
        { name: 'Economy', rows: 4, seatsPerRow: 16, startRow: 'L', price: 12 }
      ];

      const layout = [];
      
      sections?.forEach((section) => {
        for (let row = 0; row < section?.rows; row++) {
          const rowLetter = String.fromCharCode(section?.startRow?.charCodeAt(0) + row);
          const rowSeats = [];
          
          for (let seat = 1; seat <= section?.seatsPerRow; seat++) {
            const seatId = `${rowLetter}${seat}`;
            const isOccupied = Math.random() < 0.3; // 30% occupied
            const isAccessible = seat === 1 || seat === section?.seatsPerRow;
            
            rowSeats?.push({
              id: seatId,
              row: rowLetter,
              number: seat,
              section: section?.name,
              price: section?.price,
              status: isOccupied ? 'occupied' : 'available',
              isAccessible,
              isAisle: seat === 1 || seat === section?.seatsPerRow || seat === Math.floor(section?.seatsPerRow / 2)
            });
          }
          
          layout?.push({
            row: rowLetter,
            section: section?.name,
            seats: rowSeats
          });
        }
        
        // Add spacing between sections
        if (section?.name !== 'Economy') {
          layout?.push({ isSpacing: true });
        }
      });

      return layout;
    };

    setSeatLayout(generateSeatLayout());
  }, [theater, showtime]);

  const getSeatStatus = (seat) => {
    if (seat?.status === 'occupied') return 'occupied';
    if (selectedSeats?.some(s => s?.id === seat?.id)) return 'selected';
    return 'available';
  };

  const handleSeatClick = (seat) => {
    if (seat?.status === 'occupied') return;
    
    const isSelected = selectedSeats?.some(s => s?.id === seat?.id);
    
    if (isSelected) {
      onSeatSelect(selectedSeats?.filter(s => s?.id !== seat?.id));
    } else if (selectedSeats?.length < maxSeats) {
      onSeatSelect([...selectedSeats, seat]);
    }
  };

  const getSeatClassName = (seat) => {
    const status = getSeatStatus(seat);
    const baseClasses = "w-8 h-8 rounded-lg text-xs font-medium transition-cinema cursor-pointer flex items-center justify-center";
    
    switch (status) {
      case 'available':
        return `${baseClasses} seat-available bg-muted hover:bg-accent/20 text-muted-foreground hover:text-accent`;
      case 'selected':
        return `${baseClasses} seat-selected bg-accent text-accent-foreground`;
      case 'occupied':
        return `${baseClasses} seat-occupied bg-destructive text-destructive-foreground cursor-not-allowed`;
      default:
        return baseClasses;
    }
  };

  return (
    <div className="bg-card rounded-lg p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground text-lg">Select Your Seats</h3>
          <div className="text-sm text-muted-foreground">
            {selectedSeats?.length} of {maxSeats} seats selected
          </div>
        </div>
        
        {/* Screen indicator */}
        <div className="relative mb-8">
          <div className="w-full h-2 bg-gradient-gold rounded-full mb-2"></div>
          <div className="text-center text-sm text-muted-foreground">SCREEN</div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center space-x-6 mb-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-muted rounded"></div>
            <span className="text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent rounded"></div>
            <span className="text-muted-foreground">Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-destructive rounded"></div>
            <span className="text-muted-foreground">Occupied</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Accessibility" size={16} />
            <span className="text-muted-foreground">Accessible</span>
          </div>
        </div>
      </div>
      {/* Seat Grid */}
      <div className="overflow-x-auto">
        <div className="min-w-max">
          {seatLayout?.map((row, rowIndex) => {
            if (row?.isSpacing) {
              return <div key={`spacing-${rowIndex}`} className="h-4"></div>;
            }

            return (
              <div key={row?.row} className="flex items-center mb-2">
                <div className="w-8 text-center text-sm font-medium text-muted-foreground mr-4">
                  {row?.row}
                </div>
                <div className="flex items-center space-x-1">
                  {row?.seats?.map((seat, seatIndex) => (
                    <React.Fragment key={seat?.id}>
                      <button
                        className={getSeatClassName(seat)}
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat?.status === 'occupied'}
                        title={`Seat ${seat?.id} - $${seat?.price} ${seat?.isAccessible ? '(Accessible)' : ''}`}
                      >
                        {seat?.isAccessible ? (
                          <Icon name="Accessibility" size={12} />
                        ) : (
                          seat?.number
                        )}
                      </button>
                      
                      {/* Add aisle spacing */}
                      {seat?.isAisle && seatIndex < row?.seats?.length - 1 && (
                        <div className="w-4"></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <div className="w-8 text-center text-sm font-medium text-muted-foreground ml-4">
                  {row?.row}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Section pricing info */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="font-semibold text-accent">$25</div>
            <div className="text-sm text-muted-foreground">Premium</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="font-semibold text-accent">$18</div>
            <div className="text-sm text-muted-foreground">Standard</div>
          </div>
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="font-semibold text-accent">$12</div>
            <div className="text-sm text-muted-foreground">Economy</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelectionGrid;
import React, { useState } from 'react';
import Icon from '../AppIcon';

const SeatMap = ({ selectedSeats, onSeatSelect, bookedSeats = [] }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
  const seatsPerRow = 12;

  const getSeatStatus = (row, seat) => {
    const seatId = `${row}${seat}`;
    
    if (bookedSeats.includes(seatId)) {
      return 'booked';
    }
    
    if (selectedSeats.includes(seatId)) {
      return 'selected';
    }
    
    return 'available';
  };

  const handleSeatClick = (row, seat) => {
    const seatId = `${row}${seat}`;
    const status = getSeatStatus(row, seat);
    
    if (status === 'booked') {
      return; // Can't select booked seats
    }
    
    onSeatSelect(seatId);
  };

  const getSeatIcon = (status) => {
    switch (status) {
      case 'booked':
        return 'X';
      case 'selected':
        return 'Check';
      default:
        return 'Square';
    }
  };

  const getSeatColor = (status) => {
    switch (status) {
      case 'booked':
        return 'bg-gray-300 text-gray-500 cursor-not-allowed';
      case 'selected':
        return 'bg-accent text-accent-foreground cursor-pointer';
      default:
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200 cursor-pointer';
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Select Your Seats</h3>
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-100 rounded border"></div>
            <span className="text-gray-600">Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent rounded border"></div>
            <span className="text-gray-600">Selected</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-300 rounded border"></div>
            <span className="text-gray-600">Booked</span>
          </div>
        </div>
      </div>

      {/* Screen */}
      <div className="text-center mb-8">
        <div className="bg-gray-800 text-white py-2 px-8 rounded-lg inline-block">
          <span className="text-sm font-medium">SCREEN</span>
        </div>
      </div>

      {/* Seat Map */}
      <div className="space-y-2">
        {rows.map((row) => (
          <div key={row} className="flex items-center justify-center space-x-2">
            <div className="w-6 text-center text-sm font-medium text-gray-600">
              {row}
            </div>
            <div className="flex space-x-1">
              {Array.from({ length: seatsPerRow }, (_, index) => {
                const seat = index + 1;
                const status = getSeatStatus(row, seat);
                
                return (
                  <button
                    key={seat}
                    onClick={() => handleSeatClick(row, seat)}
                    disabled={status === 'booked'}
                    className={`w-8 h-8 rounded border-2 flex items-center justify-center text-xs font-medium transition-all ${getSeatColor(status)}`}
                  >
                    <Icon name={getSeatIcon(status)} size={12} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Seats Summary */}
      {selectedSeats.length > 0 && (
        <div className="mt-6 p-4 bg-accent/10 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Selected Seats:</h4>
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <span
                key={seat}
                className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium"
              >
                {seat}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Total: ${selectedSeats.length * 12.99} ({selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''})
          </p>
        </div>
      )}
    </div>
  );
};

export default SeatMap;


import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingTable = ({ bookings, onViewDetails, onUpdateStatus }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState('bookingDate');
  const [sortDirection, setSortDirection] = useState('desc');
  const itemsPerPage = 10;

  const getStatusColor = (status) => {
    const colors = {
      confirmed: 'bg-success/10 text-success',
      pending: 'bg-warning/10 text-warning',
      cancelled: 'bg-error/10 text-error',
      completed: 'bg-accent/10 text-accent'
    };
    return colors?.[status] || 'bg-muted/10 text-muted-foreground';
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedBookings = [...bookings]?.sort((a, b) => {
    const aValue = a?.[sortField];
    const bValue = b?.[sortField];
    const direction = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'string') {
      return aValue?.localeCompare(bValue) * direction;
    }
    return (aValue - bValue) * direction;
  });

  const paginatedBookings = sortedBookings?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(bookings?.length / itemsPerPage);

  const SortButton = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 text-left font-medium text-muted-foreground hover:text-foreground transition-cinema"
    >
      <span>{children}</span>
      <Icon 
        name={sortField === field ? (sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown') : 'ChevronsUpDown'} 
        size={16} 
      />
    </button>
  );

  return (
    <div className="card-cinema">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Bookings</h3>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" iconName="Download">
            Export
          </Button>
          <Button variant="outline" size="sm" iconName="Filter">
            Filter
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4">
                <SortButton field="bookingId">Booking ID</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="customerName">Customer</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="movieTitle">Movie</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="showtime">Showtime</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="seats">Seats</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="amount">Amount</SortButton>
              </th>
              <th className="text-left py-3 px-4">
                <SortButton field="status">Status</SortButton>
              </th>
              <th className="text-left py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedBookings?.map((booking) => (
              <tr key={booking?.bookingId} className="border-b border-border hover:bg-muted/30 transition-cinema">
                <td className="py-3 px-4">
                  <span className="font-mono text-sm text-foreground">#{booking?.bookingId}</span>
                </td>
                <td className="py-3 px-4">
                  <div>
                    <p className="font-medium text-foreground">{booking?.customerName}</p>
                    <p className="text-sm text-muted-foreground">{booking?.customerEmail}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <p className="font-medium text-foreground">{booking?.movieTitle}</p>
                </td>
                <td className="py-3 px-4">
                  <div>
                    <p className="text-sm text-foreground">{booking?.showDate}</p>
                    <p className="text-sm text-muted-foreground">{booking?.showTime}</p>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-foreground">{booking?.seats?.join(', ')}</span>
                </td>
                <td className="py-3 px-4">
                  <span className="font-medium text-foreground">${booking?.amount}</span>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking?.status)}`}>
                    {booking?.status?.charAt(0)?.toUpperCase() + booking?.status?.slice(1)}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Eye"
                      onClick={() => onViewDetails(booking)}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Edit"
                      onClick={() => onUpdateStatus(booking)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, bookings?.length)} of {bookings?.length} bookings
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            />
            <span className="text-sm text-foreground px-3 py-1">
              {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingTable;
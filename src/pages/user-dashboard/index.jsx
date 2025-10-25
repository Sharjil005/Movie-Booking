import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BookingCard from '../../components/dashboard/BookingCard';
import MovieRecommendations from '../../components/dashboard/MovieRecommendations';
import ActivityFeed from '../../components/dashboard/ActivityFeed';
import StatsWidget from '../../components/dashboard/StatsWidget';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      navigate('/auth');
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleCancelBooking = (booking) => {
    if (window.confirm(`Are you sure you want to cancel your booking for ${booking.movie.title}?`)) {
      alert('Booking cancelled successfully!');
      // In real app, update booking status
    }
  };

  const handleRescheduleBooking = (booking) => {
    alert(`Redirecting to reschedule ${booking.movie.title}...`);
    // In real app, navigate to reschedule page
  };

  const handleDownloadTicket = (booking) => {
    alert(`Downloading ticket for ${booking.movie.title}...`);
    // In real app, generate and download PDF ticket
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const mockBookings = [
    {
      bookingId: "BK001234",
      movie: {
        title: "Dune: Part Two",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        genre: "Sci-Fi, Adventure",
        duration: "2h 46m"
      },
      theater: {
        name: "CineMax Downtown",
        address: "123 Main Street, Downtown"
      },
      showtime: {
        date: "2024-01-15",
        time: "7:30 PM"
      },
      selectedSeats: ["A5", "A6"],
      totalAmount: 24.99,
      status: "confirmed",
      paymentMethod: "Credit Card",
      bookingDate: "2024-01-10"
    },
    {
      bookingId: "BK001235",
      movie: {
        title: "Oppenheimer",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
        genre: "Biography, Drama",
        duration: "3h 0m"
      },
      theater: {
        name: "CineMax Mall",
        address: "456 Mall Street, Shopping District"
      },
      showtime: {
        date: "2024-01-20",
        time: "9:15 PM"
      },
      selectedSeats: ["B8"],
      totalAmount: 12.99,
      status: "confirmed",
      paymentMethod: "Credit Card",
      bookingDate: "2024-01-12"
    },
    {
      bookingId: "BK001236",
      movie: {
        title: "Avatar: The Way of Water",
        poster: "https://images.unsplash.com/photo-1489599735734-79b4f9ab7b34?w=400&h=600&fit=crop",
        genre: "Sci-Fi, Adventure",
        duration: "2h 20m"
      },
      theater: {
        name: "Starlight Cinema",
        address: "789 Oak Avenue, Midtown"
      },
      showtime: {
        date: "2024-01-25",
        time: "6:45 PM"
      },
      selectedSeats: ["C3", "C4"],
      totalAmount: 25.98,
      status: "completed",
      paymentMethod: "Credit Card",
      bookingDate: "2024-01-15"
    }
  ];

  const userStats = {
    totalBookings: 12,
    moviesWatched: 8,
    favoriteGenres: 3,
    totalSpent: 156.75,
    loyaltyPoints: 1250,
    memberSince: "Jan 2024"
  };

  const mockFavorites = [
    {
      id: 1,
      title: "Dune: Part Two",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      rating: 8.9
    },
    {
      id: 2,
      title: "Oppenheimer",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      rating: 8.7
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-accent to-accent/80 rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
              <p className="text-accent-foreground/80">Manage your bookings and discover new movies</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => navigate('/')}
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Icon name="Home" size={16} className="mr-2" />
                Home
              </Button>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="border-white/30 text-white hover:bg-white/10"
              >
                <Icon name="LogOut" size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
          {[
            { id: 'overview', label: 'Overview', icon: 'BarChart3' },
            { id: 'bookings', label: 'My Bookings', icon: 'Ticket' },
            { id: 'favorites', label: 'Favorites', icon: 'Heart' },
            { id: 'profile', label: 'Profile', icon: 'User' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-4 py-2 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon name={tab.icon} size={16} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Statistics Widget */}
              <StatsWidget userStats={userStats} />

              {/* Recent Bookings */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Recent Bookings</h2>
                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('bookings')}
                    className="text-accent border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    View All
                    <Icon name="ArrowRight" size={16} className="ml-2" />
                  </Button>
                </div>
                <div className="space-y-4">
                  {mockBookings.slice(0, 2).map((booking) => (
                    <BookingCard
                      key={booking.bookingId}
                      booking={booking}
                      onCancel={handleCancelBooking}
                      onReschedule={handleRescheduleBooking}
                      onDownload={handleDownloadTicket}
                    />
                  ))}
                </div>
              </div>

              {/* Movie Recommendations */}
              <MovieRecommendations userPreferences={{}} />

              {/* Activity Feed */}
              <ActivityFeed />
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h2>
              {mockBookings.map((booking) => (
                <BookingCard
                  key={booking.bookingId}
                  booking={booking}
                  onCancel={handleCancelBooking}
                  onReschedule={handleRescheduleBooking}
                  onDownload={handleDownloadTicket}
                />
              ))}
            </div>
          )}

          {activeTab === 'favorites' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Favorite Movies</h2>
              <div className="grid md:grid-cols-4 gap-6">
                {mockFavorites.map((movie) => (
                  <div key={movie.id} className="bg-white rounded-xl overflow-hidden shadow-sm border">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">{movie.title}</h3>
                      <div className="flex items-center">
                        <Icon name="Star" size={16} className="text-yellow-500 mr-1" />
                        <span className="text-sm text-gray-600">{movie.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={user.name}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={user.email}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Member Since</label>
                    <input
                      type="text"
                      value="January 2024"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
                      readOnly
                    />
                  </div>
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Update Profile
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
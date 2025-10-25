import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MovieManagement from '../../components/admin/MovieManagement';
import TheaterManagement from '../../components/admin/TheaterManagement';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Total Movies',
      value: '156',
      change: '+12',
      changeType: 'positive',
      icon: 'Film',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      title: 'Active Theaters',
      value: '25',
      change: '+2',
      changeType: 'positive',
      icon: 'MapPin',
      color: 'text-green-600 bg-green-100'
    },
    {
      title: 'Total Bookings',
      value: '12,456',
      change: '+1,234',
      changeType: 'positive',
      icon: 'Ticket',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      title: 'Revenue',
      value: '$156,789',
      change: '+$12,456',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      title: 'Active Users',
      value: '8,945',
      change: '+456',
      changeType: 'positive',
      icon: 'Users',
      color: 'text-pink-600 bg-pink-100'
    },
    {
      title: 'Avg Rating',
      value: '4.7',
      change: '+0.2',
      changeType: 'positive',
      icon: 'Star',
      color: 'text-orange-600 bg-orange-100'
    }
  ];

  const recentBookings = [
    {
      id: 1,
      user: 'John Doe',
      movie: 'Dune: Part Two',
      theater: 'CineMax Downtown',
      date: '2024-01-15',
      time: '7:30 PM',
      seats: ['A5', 'A6'],
      amount: 24.99,
      status: 'confirmed'
    },
    {
      id: 2,
      user: 'Jane Smith',
      movie: 'Oppenheimer',
      theater: 'Starlight Cinema',
      date: '2024-01-15',
      time: '9:15 PM',
      seats: ['B8'],
      amount: 12.99,
      status: 'confirmed'
    },
    {
      id: 3,
      user: 'Mike Johnson',
      movie: 'Avatar: The Way of Water',
      theater: 'Metro Multiplex',
      date: '2024-01-16',
      time: '6:45 PM',
      seats: ['C3', 'C4'],
      amount: 25.98,
      status: 'completed'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getChangeColor = (changeType) => {
    switch (changeType) {
      case 'positive':
        return 'text-green-600';
      case 'negative':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                  Manage your cinema operations, movies, theaters, and bookings
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  onClick={() => navigate('/')}
                  className="text-accent border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon name="Home" size={16} className="mr-2" />
                  Back to Home
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 mb-8 bg-gray-100 p-1 rounded-lg">
            {[
              { id: 'overview', label: 'Overview', icon: 'BarChart3' },
              { id: 'movies', label: 'Movies', icon: 'Film' },
              { id: 'theaters', label: 'Theaters', icon: 'MapPin' },
              { id: 'bookings', label: 'Bookings', icon: 'Ticket' },
              { id: 'users', label: 'Users', icon: 'Users' },
              { id: 'reports', label: 'Reports', icon: 'FileText' }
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
                {/* Statistics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow">
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                          <Icon name={stat.icon} size={24} />
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${getChangeColor(stat.changeType)}`}>
                            {stat.change}
                          </p>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
                        <p className="text-sm text-gray-600">{stat.title}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Bookings */}
                <div className="bg-white rounded-xl p-6 shadow-sm border">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">Recent Bookings</h2>
                    <Button
                      variant="outline"
                      onClick={() => setActiveTab('bookings')}
                      className="text-accent border-accent hover:bg-accent hover:text-accent-foreground"
                    >
                      View All
                      <Icon name="ArrowRight" size={16} className="ml-2" />
                    </Button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">User</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Movie</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Theater</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Date & Time</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Seats</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Amount</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentBookings.map((booking) => (
                          <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                            <td className="py-3 px-4 text-sm text-gray-900">{booking.user}</td>
                            <td className="py-3 px-4 text-sm text-gray-900">{booking.movie}</td>
                            <td className="py-3 px-4 text-sm text-gray-900">{booking.theater}</td>
                            <td className="py-3 px-4 text-sm text-gray-900">
                              {booking.date} at {booking.time}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-900">
                              {booking.seats.join(', ')}
                            </td>
                            <td className="py-3 px-4 text-sm text-gray-900">
                              ${booking.amount.toFixed(2)}
                            </td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'movies' && <MovieManagement />}
            {activeTab === 'theaters' && <TheaterManagement />}

            {activeTab === 'bookings' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">All Bookings</h2>
                <div className="text-center py-12">
                  <Icon name="Ticket" size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Booking management interface coming soon...</p>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">User Management</h2>
                <div className="text-center py-12">
                  <Icon name="Users" size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">User management interface coming soon...</p>
                </div>
              </div>
            )}

            {activeTab === 'reports' && (
              <div className="bg-white rounded-xl p-6 shadow-sm border">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Reports & Analytics</h2>
                <div className="text-center py-12">
                  <Icon name="FileText" size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">Reports and analytics coming soon...</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
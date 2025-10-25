import React from 'react';
import Icon from '../AppIcon';

const StatsWidget = ({ userStats }) => {
  const stats = [
    {
      title: 'Total Bookings',
      value: userStats.totalBookings,
      change: '+12%',
      changeType: 'positive',
      icon: 'Ticket',
      color: 'text-blue-600 bg-blue-100'
    },
    {
      title: 'Movies Watched',
      value: userStats.moviesWatched,
      change: '+8%',
      changeType: 'positive',
      icon: 'Film',
      color: 'text-green-600 bg-green-100'
    },
    {
      title: 'Favorite Genres',
      value: userStats.favoriteGenres,
      change: 'Sci-Fi, Action',
      changeType: 'neutral',
      icon: 'Heart',
      color: 'text-pink-600 bg-pink-100'
    },
    {
      title: 'Total Spent',
      value: `$${userStats.totalSpent}`,
      change: '+15%',
      changeType: 'positive',
      icon: 'DollarSign',
      color: 'text-purple-600 bg-purple-100'
    },
    {
      title: 'Loyalty Points',
      value: userStats.loyaltyPoints,
      change: '+250',
      changeType: 'positive',
      icon: 'Award',
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      title: 'Member Since',
      value: userStats.memberSince,
      change: 'Premium',
      changeType: 'neutral',
      icon: 'Crown',
      color: 'text-orange-600 bg-orange-100'
    }
  ];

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
  );
};

export default StatsWidget;


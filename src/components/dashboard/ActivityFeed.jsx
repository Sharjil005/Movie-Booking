import React, { useState } from 'react';
import Icon from '../AppIcon';

const ActivityFeed = () => {
  const [filter, setFilter] = useState('all');

  const activities = [
    {
      id: 1,
      type: 'booking',
      title: 'New booking confirmed',
      description: 'Dune: Part Two at CineMax Downtown',
      time: '2 hours ago',
      icon: 'Ticket',
      color: 'text-green-600 bg-green-100'
    },
    {
      id: 2,
      type: 'recommendation',
      title: 'New recommendation',
      description: 'Based on your viewing history',
      time: '1 day ago',
      icon: 'Heart',
      color: 'text-pink-600 bg-pink-100'
    },
    {
      id: 3,
      type: 'promotion',
      title: 'Special offer available',
      description: '20% off on weekend shows',
      time: '2 days ago',
      icon: 'Tag',
      color: 'text-orange-600 bg-orange-100'
    },
    {
      id: 4,
      type: 'review',
      title: 'Review reminder',
      description: 'Rate your last movie experience',
      time: '3 days ago',
      icon: 'Star',
      color: 'text-yellow-600 bg-yellow-100'
    },
    {
      id: 5,
      type: 'booking',
      title: 'Booking cancelled',
      description: 'Oppenheimer at Starlight Cinema',
      time: '1 week ago',
      icon: 'X',
      color: 'text-red-600 bg-red-100'
    },
    {
      id: 6,
      type: 'achievement',
      title: 'Achievement unlocked',
      description: 'Movie Buff - Watched 10 movies this month',
      time: '1 week ago',
      icon: 'Award',
      color: 'text-purple-600 bg-purple-100'
    }
  ];

  const filteredActivities = filter === 'all' 
    ? activities 
    : activities.filter(activity => activity.type === filter);

  const getFilterCount = (type) => {
    if (type === 'all') return activities.length;
    return activities.filter(activity => activity.type === type).length;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Recent Activity</h3>
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {[
            { id: 'all', label: 'All' },
            { id: 'booking', label: 'Bookings' },
            { id: 'recommendation', label: 'Recommendations' },
            { id: 'promotion', label: 'Offers' }
          ].map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                filter === filterOption.id
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {filterOption.label}
              <span className="ml-1 text-xs text-gray-500">
                ({getFilterCount(filterOption.id)})
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredActivities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.color}`}>
              <Icon name={activity.icon} size={20} />
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-900 mb-1">{activity.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{activity.description}</p>
              <p className="text-xs text-gray-500">{activity.time}</p>
            </div>

            <div className="flex-shrink-0">
              <button className="text-gray-400 hover:text-gray-600 transition-colors">
                <Icon name="MoreHorizontal" size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredActivities.length === 0 && (
        <div className="text-center py-8">
          <Icon name="Inbox" size={48} className="text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No activities found</p>
        </div>
      )}

      <div className="mt-6 text-center">
        <button className="text-sm text-accent hover:text-accent/80 font-medium transition-colors">
          View All Activity
        </button>
      </div>
    </div>
  );
};

export default ActivityFeed;


import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialActivity = ({ activities, userReviews, onShareExperience, onLikeActivity, onFollowUser }) => {
  const [activeTab, setActiveTab] = useState('activity');

  const getActivityIcon = (type) => {
    switch (type) {
      case 'booking': return 'Ticket';
      case 'review': return 'Star';
      case 'watchlist': return 'Plus';
      case 'share': return 'Share2';
      default: return 'Activity';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'booking': return 'text-accent';
      case 'review': return 'text-warning';
      case 'watchlist': return 'text-success';
      case 'share': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Social Activity</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Share2"
          iconPosition="left"
          onClick={onShareExperience}
        >
          Share Experience
        </Button>
      </div>
      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted/30 rounded-lg p-1">
        {[
          { id: 'activity', label: 'Activity Feed', icon: 'Activity' },
          { id: 'reviews', label: 'My Reviews', icon: 'Star' }
        ]?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md transition-cinema ${
              activeTab === tab?.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span className="text-sm font-medium">{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Activity Feed */}
      {activeTab === 'activity' && (
        <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-hide">
          {activities?.map((activity) => (
            <div key={activity?.id} className="flex items-start space-x-3 p-3 hover:bg-muted/30 rounded-lg transition-cinema">
              <Image
                src={activity?.user?.avatar}
                alt={activity?.user?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-medium text-foreground text-sm">{activity?.user?.name}</span>
                  <div className={`p-1 rounded-full ${getActivityColor(activity?.type)}`}>
                    <Icon name={getActivityIcon(activity?.type)} size={12} />
                  </div>
                  <span className="text-xs text-muted-foreground">{formatTimeAgo(activity?.timestamp)}</span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-2">{activity?.description}</p>
                
                {activity?.movie && (
                  <div className="flex items-center space-x-3 p-2 bg-muted/50 rounded-lg mb-2">
                    <Image
                      src={activity?.movie?.poster}
                      alt={activity?.movie?.title}
                      className="w-12 h-16 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium text-foreground text-sm">{activity?.movie?.title}</p>
                      <p className="text-xs text-muted-foreground">{activity?.movie?.genre} • {activity?.movie?.year}</p>
                      {activity?.rating && (
                        <div className="flex items-center space-x-1 mt-1">
                          {[...Array(5)]?.map((_, i) => (
                            <Icon
                              key={i}
                              name="Star"
                              size={12}
                              color={i < activity?.rating ? "var(--color-cinema-gold)" : "var(--color-muted)"}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => onLikeActivity(activity?.id)}
                    className={`flex items-center space-x-1 text-xs transition-cinema ${
                      activity?.isLiked ? 'text-destructive' : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Icon name="Heart" size={14} />
                    <span>{activity?.likes}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-cinema">
                    <Icon name="MessageCircle" size={14} />
                    <span>{activity?.comments}</span>
                  </button>
                  
                  <button className="flex items-center space-x-1 text-xs text-muted-foreground hover:text-foreground transition-cinema">
                    <Icon name="Share2" size={14} />
                    <span>Share</span>
                  </button>
                </div>
              </div>
              
              {!activity?.user?.isFollowing && activity?.user?.id !== 'current-user' && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onFollowUser(activity?.user?.id)}
                >
                  Follow
                </Button>
              )}
            </div>
          ))}
        </div>
      )}
      {/* My Reviews */}
      {activeTab === 'reviews' && (
        <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-hide">
          {userReviews?.map((review) => (
            <div key={review?.id} className="p-4 border border-border rounded-lg">
              <div className="flex items-start space-x-3 mb-3">
                <Image
                  src={review?.movie?.poster}
                  alt={review?.movie?.title}
                  className="w-16 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{review?.movie?.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          color={i < review?.rating ? "var(--color-cinema-gold)" : "var(--color-muted)"}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{formatTimeAgo(review?.createdAt)}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">{review?.content}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{review?.likes} likes</span>
                  <span>{review?.helpful} found helpful</span>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="sm" iconName="Edit" />
                  <Button variant="ghost" size="sm" iconName="Trash2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SocialActivity;
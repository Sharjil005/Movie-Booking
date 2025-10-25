import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const MovieInfo = ({ movie }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'cast', label: 'Cast & Crew', icon: 'Users' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' },
    { id: 'showtimes', label: 'Showtimes', icon: 'Clock' }
  ];

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Plot Summary */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-4">Plot Summary</h3>
        <p className="text-muted-foreground leading-relaxed">
          {movie?.plotSummary}
        </p>
      </div>

      {/* Movie Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Director</h4>
          <p className="text-muted-foreground">{movie?.director}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Producer</h4>
          <p className="text-muted-foreground">{movie?.producer}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Music Director</h4>
          <p className="text-muted-foreground">{movie?.musicDirector}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Language</h4>
          <p className="text-muted-foreground">{movie?.language}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Budget</h4>
          <p className="text-muted-foreground">{movie?.budget}</p>
        </div>
        <div className="space-y-2">
          <h4 className="font-medium text-foreground">Box Office</h4>
          <p className="text-muted-foreground">{movie?.boxOffice}</p>
        </div>
      </div>

      {/* Genres */}
      <div>
        <h4 className="font-medium text-foreground mb-3">Genres</h4>
        <div className="flex flex-wrap gap-2">
          {movie?.genres?.map((genre, index) => (
            <span
              key={index}
              className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCast = () => (
    <div className="space-y-8">
      {/* Main Cast */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-6">Main Cast</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movie?.cast?.map((actor, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className="w-24 h-24 mx-auto mb-3 rounded-full overflow-hidden cinema-shadow group-hover:cinema-glow transition-cinema">
                <Image
                  src={actor?.image}
                  alt={actor?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="font-medium text-foreground group-hover:text-accent transition-cinema">
                {actor?.name}
              </h4>
              <p className="text-sm text-muted-foreground">{actor?.character}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Crew */}
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-6">Key Crew</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {movie?.crew?.map((member, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-card rounded-lg">
              <div className="w-12 h-12 rounded-full overflow-hidden cinema-shadow">
                <Image
                  src={member?.image}
                  alt={member?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-medium text-foreground">{member?.name}</h4>
                <p className="text-sm text-muted-foreground">{member?.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-6">
      {/* Review Summary */}
      <div className="bg-card p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-foreground">User Reviews</h3>
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={16}
                  className={`${
                    i < Math.floor(movie?.rating)
                      ? 'text-accent fill-current' :'text-gray-400'
                  }`}
                />
              ))}
            </div>
            <span className="font-semibold text-foreground">{movie?.rating}/5</span>
            <span className="text-muted-foreground">({movie?.reviews} reviews)</span>
          </div>
        </div>
        
        {/* Rating Breakdown */}
        <div className="space-y-2">
          {[5, 4, 3, 2, 1]?.map((stars) => (
            <div key={stars} className="flex items-center space-x-3">
              <span className="text-sm text-muted-foreground w-8">{stars}★</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full"
                  style={{ width: `${movie?.ratingBreakdown?.[stars]}%` }}
                ></div>
              </div>
              <span className="text-sm text-muted-foreground w-12">
                {movie?.ratingBreakdown?.[stars]}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Individual Reviews */}
      <div className="space-y-4">
        {movie?.userReviews?.map((review, index) => (
          <div key={index} className="bg-card p-6 rounded-lg">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={review?.userAvatar}
                    alt={review?.userName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{review?.userName}</h4>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={12}
                          className={`${
                            i < review?.rating
                              ? 'text-accent fill-current' :'text-gray-400'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{review?.date}</span>
                  </div>
                </div>
              </div>
              {review?.verified && (
                <span className="bg-success/10 text-success px-2 py-1 rounded text-xs font-medium">
                  Verified Purchase
                </span>
              )}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-3">{review?.comment}</p>
            <div className="flex items-center space-x-4 text-sm">
              <button className="flex items-center space-x-1 text-muted-foreground hover:text-accent transition-cinema">
                <Icon name="ThumbsUp" size={14} />
                <span>{review?.helpful}</span>
              </button>
              <button className="flex items-center space-x-1 text-muted-foreground hover:text-accent transition-cinema">
                <Icon name="MessageSquare" size={14} />
                <span>Reply</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderShowtimes = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-foreground">Available Showtimes</h3>
      <div className="space-y-4">
        {movie?.showtimes?.map((theater, index) => (
          <div key={index} className="bg-card p-6 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-semibold text-foreground">{theater?.name}</h4>
                <p className="text-sm text-muted-foreground flex items-center space-x-1">
                  <Icon name="MapPin" size={14} />
                  <span>{theater?.location}</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Distance</p>
                <p className="font-medium text-foreground">{theater?.distance}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {theater?.times?.map((time, timeIndex) => (
                <button
                  key={timeIndex}
                  className="p-3 border border-border rounded-lg text-center hover:border-accent hover:bg-accent/5 transition-cinema"
                >
                  <div className="font-medium text-foreground">{time?.time}</div>
                  <div className="text-xs text-muted-foreground">{time?.type}</div>
                  <div className="text-xs text-accent font-medium">${time?.price}</div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'cast':
        return renderCast();
      case 'reviews':
        return renderReviews();
      case 'showtimes':
        return renderShowtimes();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="bg-background py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Tab Navigation */}
        <div className="border-b border-border mb-8">
          <nav className="flex space-x-8 overflow-x-auto scrollbar-hide">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-cinema ${
                  activeTab === tab?.id
                    ? 'border-accent text-accent' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default MovieInfo;
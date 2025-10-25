import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TheaterDetails = ({ theater, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!theater) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Info' },
    { id: 'amenities', label: 'Amenities', icon: 'Star' },
    { id: 'events', label: 'Events', icon: 'Calendar' },
    { id: 'reviews', label: 'Reviews', icon: 'MessageSquare' }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h4 className="font-semibold text-foreground mb-3">Theater Information</h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{theater?.address}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="Phone" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{theater?.phone}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="Clock" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{theater?.operatingHours}</span>
            </div>
            <div className="flex items-center space-x-3">
              <Icon name="Car" size={16} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{theater?.parkingInfo}</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-foreground mb-3">Quick Stats</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">{theater?.screens}</div>
              <div className="text-sm text-muted-foreground">Screens</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">{theater?.totalSeats}</div>
              <div className="text-sm text-muted-foreground">Total Seats</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-accent">{theater?.rating}</div>
              <div className="text-sm text-muted-foreground">Rating</div>
            </div>
            <div className="text-center p-3 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-foreground">{theater?.reviewCount}</div>
              <div className="text-sm text-muted-foreground">Reviews</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-foreground mb-3">About</h4>
        <p className="text-muted-foreground leading-relaxed">{theater?.description}</p>
      </div>
    </div>
  );

  const renderAmenities = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {theater?.amenities?.map((amenity, index) => (
        <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name={amenity?.icon} size={16} color="var(--color-accent)" />
          </div>
          <div>
            <h5 className="font-semibold text-foreground mb-1">{amenity?.name}</h5>
            <p className="text-sm text-muted-foreground">{amenity?.description}</p>
          </div>
        </div>
      ))}
    </div>
  );

  const renderEvents = () => (
    <div className="space-y-4">
      {theater?.specialEvents && theater?.specialEvents?.length > 0 ? (
        theater?.specialEvents?.map((event, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h5 className="font-semibold text-foreground mb-1">{event?.name}</h5>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} />
                    <span>{event?.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Clock" size={14} />
                    <span>{event?.time}</span>
                  </div>
                </div>
              </div>
              <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                {event?.price}
              </div>
            </div>
            <p className="text-muted-foreground mb-3">{event?.description}</p>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </div>
        ))
      ) : (
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h5 className="font-semibold text-foreground mb-2">No Special Events</h5>
          <p className="text-muted-foreground">Check back later for upcoming events and exclusive screenings.</p>
        </div>
      )}
    </div>
  );

  const renderReviews = () => (
    <div className="space-y-4">
      {theater?.reviews && theater?.reviews?.length > 0 ? (
        theater?.reviews?.map((review, index) => (
          <div key={index} className="border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                  <span className="font-semibold text-foreground">{review?.author?.charAt(0)}</span>
                </div>
                <div>
                  <h6 className="font-semibold text-foreground">{review?.author}</h6>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={14}
                          color={i < review?.rating ? "var(--color-accent)" : "var(--color-muted-foreground)"}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">{review?.date}</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-muted-foreground">{review?.comment}</p>
          </div>
        ))
      ) : (
        <div className="text-center py-8">
          <Icon name="MessageSquare" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
          <h5 className="font-semibold text-foreground mb-2">No Reviews Yet</h5>
          <p className="text-muted-foreground">Be the first to leave a review for this theater.</p>
        </div>
      )}
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview();
      case 'amenities':
        return renderAmenities();
      case 'events':
        return renderEvents();
      case 'reviews':
        return renderReviews();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="fixed inset-4 bg-background rounded-lg cinema-shadow-lg overflow-hidden">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden">
                <Image
                  src={theater?.image}
                  alt={theater?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display font-bold text-2xl text-foreground">{theater?.name}</h2>
                <div className="flex items-center space-x-4 mt-1">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={16} color="var(--color-accent)" />
                    <span className="text-sm font-medium text-foreground">{theater?.rating}</span>
                    <span className="text-sm text-muted-foreground">({theater?.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={16} color="var(--color-muted-foreground)" />
                    <span className="text-sm text-muted-foreground">{theater?.distance}</span>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            />
          </div>

          {/* Tabs */}
          <div className="flex items-center space-x-1 px-6 py-4 border-b border-border">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-cinema font-medium ${
                  activeTab === tab?.id
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {renderTabContent()}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between p-6 border-t border-border">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                iconName="Navigation"
                iconPosition="left"
                onClick={() => {
                  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${theater?.coordinates?.lat},${theater?.coordinates?.lng}`;
                  window.open(mapsUrl, '_blank');
                }}
              >
                Get Directions
              </Button>
              <Button
                variant="outline"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.open(`tel:${theater?.phone}`, '_self')}
              >
                Call Theater
              </Button>
            </div>
            <Button
              variant="default"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
              onClick={() => {
                onClose();
                // Navigate to booking interface with theater pre-selected
              }}
            >
              Book Tickets
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterDetails;
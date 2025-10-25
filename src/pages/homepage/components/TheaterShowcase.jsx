import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TheaterShowcase = () => {
  const navigate = useNavigate();

  const featuredTheaters = [
    {
      id: 1,
      name: "Grand Plaza IMAX",
      location: "Downtown District",
      image: "https://images.unsplash.com/photo-1489599904472-84978f312dd2?w=600&h=400&fit=crop",
      features: ["IMAX", "Dolby Atmos", "Recliner Seats", "Premium Dining"],
      distance: "2.3 miles",
      rating: 4.8,
      totalScreens: 12,
      parkingAvailable: true,
      specialOffers: "20% off on weekdays"
    },
    {
      id: 2,
      name: "Westfield Luxury Cinema",
      location: "Shopping Mall Complex",
      image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600&h=400&fit=crop",
      features: ["4DX", "VIP Lounge", "Gourmet Concessions", "Valet Parking"],
      distance: "4.1 miles",
      rating: 4.9,
      totalScreens: 8,
      parkingAvailable: true,
      specialOffers: "Free popcorn on Sundays"
    },
    {
      id: 3,
      name: "Suburban Movie House",
      location: "Residential Area",
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&h=400&fit=crop",
      features: ["Family Friendly", "Affordable Pricing", "Large Screens", "Snack Bar"],
      distance: "6.8 miles",
      rating: 4.6,
      totalScreens: 6,
      parkingAvailable: true,
      specialOffers: "Kids tickets $5 on weekends"
    }
  ];

  const handleTheaterClick = (theaterId) => {
    navigate('/theater-locations', { state: { theaterId } });
  };

  const handleViewAllTheaters = () => {
    navigate('/theater-locations');
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Premium Theater Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our partner theaters with state-of-the-art technology and luxury amenities
          </p>
        </div>

        {/* Featured Theaters */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {featuredTheaters?.map((theater) => (
            <div
              key={theater?.id}
              className="card-cinema group cursor-pointer overflow-hidden"
              onClick={() => handleTheaterClick(theater?.id)}
            >
              {/* Theater Image */}
              <div className="relative h-48 mb-6 -mx-6 -mt-6">
                <Image
                  src={theater?.image}
                  alt={theater?.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Distance Badge */}
                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                  {theater?.distance}
                </div>

                {/* Special Offer Badge */}
                <div className="absolute bottom-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {theater?.specialOffers}
                </div>
              </div>

              {/* Theater Info */}
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-xl text-foreground group-hover:text-accent transition-cinema mb-1">
                    {theater?.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="MapPin" size={16} />
                    <span className="text-sm">{theater?.location}</span>
                  </div>
                </div>

                {/* Rating and Screens */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={16} className="fill-current text-accent" />
                      <span className="font-semibold text-foreground">{theater?.rating}</span>
                    </div>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{theater?.totalScreens} screens</span>
                  </div>
                  
                  {theater?.parkingAvailable && (
                    <div className="flex items-center space-x-1 text-success">
                      <Icon name="Car" size={16} />
                      <span className="text-xs font-medium">Parking</span>
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2">
                  {theater?.features?.map((feature, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-2">
                  <Button
                    variant="default"
                    size="sm"
                    iconName="MapPin"
                    iconPosition="left"
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleTheaterClick(theater?.id);
                    }}
                    className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    View Details
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Navigation"
                    onClick={(e) => {
                      e?.stopPropagation();
                      // Open directions in new tab
                      window.open(`https://maps.google.com/maps?q=${encodeURIComponent(theater?.name + ' ' + theater?.location)}`, '_blank');
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Theater Network Stats */}
        <div className="bg-gradient-cinema rounded-2xl p-8 text-white mb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-accent mb-2">25+</div>
              <div className="text-sm opacity-90">Theater Locations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">180+</div>
              <div className="text-sm opacity-90">Total Screens</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">50K+</div>
              <div className="text-sm opacity-90">Seats Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent mb-2">4.7</div>
              <div className="text-sm opacity-90">Average Rating</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            iconName="MapPin"
            iconPosition="left"
            onClick={handleViewAllTheaters}
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground"
          >
            Explore All Theaters
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TheaterShowcase;
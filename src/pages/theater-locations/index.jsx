import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Icon from '../../components/AppIcon';
import TheaterCard from './components/TheaterCard';
import TheaterMap from './components/TheaterMap';
import FilterPanel from './components/FilterPanel';
import TheaterDetails from './components/TheaterDetails';

const TheaterLocations = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    distance: 'all',
    sortBy: 'distance',
    amenities: [],
    premiumOnly: false,
    chainOnly: false,
    independentOnly: false,
    priceRange: [],
    hasSpecialEvents: false,
    hasExclusiveScreenings: false,
    hasPrivateBookings: false
  });

  // Mock theater data
  const theaters = [
    {
      id: 1,
      name: "CinePlex Downtown",
      address: "123 Main Street, Downtown, NY 10001",
      phone: "(555) 123-4567",
      coordinates: { lat: 40.7589, lng: -73.9851 },
      distance: "0.8 miles",
      travelTime: "12 min drive",
      rating: 4.5,
      reviewCount: 1247,
      screens: 12,
      totalSeats: 2400,
      isPremium: true,
      operatingHours: "10:00 AM - 12:00 AM",
      parkingInfo: "Free parking available",
      image: "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=800&h=600&fit=crop",
      description: `Experience premium cinema at its finest with state-of-the-art technology and luxury amenities. Our flagship downtown location features the latest in projection and sound technology, comfortable seating, and a full-service concession stand.`,
      amenities: [
        { name: "IMAX", icon: "Monitor", description: "Immersive large-format cinema experience" },
        { name: "Dolby Atmos", icon: "Volume2", description: "Revolutionary 3D surround sound technology" },
        { name: "Recliner Seats", icon: "Armchair", description: "Luxury leather recliners with footrests" },
        { name: "Reserved Seating", icon: "Bookmark", description: "Choose your exact seat in advance" },
        { name: "Food Court", icon: "Coffee", description: "Full dining options and gourmet concessions" },
        { name: "Free Parking", icon: "Car", description: "Complimentary parking for all guests" }
      ],
      specialEvents: [
        {
          name: "Midnight Movie Marathon",
          date: "October 31, 2024",
          time: "11:00 PM",
          price: "$25",
          description: "Join us for a spooky night of classic horror films with special themed concessions and prizes."
        }
      ],
      reviews: [
        {
          author: "Sarah Johnson",
          rating: 5,
          date: "2 days ago",
          comment: "Amazing theater with comfortable seating and great sound quality. The IMAX experience was incredible!"
        },
        {
          author: "Mike Chen",
          rating: 4,
          date: "1 week ago",
          comment: "Clean facilities and friendly staff. The recliner seats are so comfortable. Will definitely come back."
        }
      ]
    },
    {
      id: 2,
      name: "Starlight Cinema",
      address: "456 Oak Avenue, Midtown, NY 10002",
      phone: "(555) 234-5678",
      coordinates: { lat: 40.7505, lng: -73.9934 },
      distance: "1.2 miles",
      travelTime: "18 min drive",
      rating: 4.2,
      reviewCount: 892,
      screens: 8,
      totalSeats: 1600,
      isPremium: false,
      operatingHours: "11:00 AM - 11:30 PM",
      parkingInfo: "Paid parking - $5/hour",
      image: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=800&h=600&fit=crop",
      description: `A classic neighborhood cinema offering the latest blockbusters and indie films in a cozy, welcoming atmosphere. Perfect for date nights and family outings with affordable pricing and friendly service.`,
      amenities: [
        { name: "Digital Projection", icon: "Monitor", description: "Crystal clear digital cinema projection" },
        { name: "Surround Sound", icon: "Volume2", description: "High-quality surround sound system" },
        { name: "Comfortable Seating", icon: "Armchair", description: "Plush traditional theater seating" },
        { name: "Concessions", icon: "Coffee", description: "Classic movie theater snacks and drinks" },
        { name: "Group Discounts", icon: "Users", description: "Special rates for groups of 10 or more" }
      ],
      specialEvents: [],
      reviews: [
        {
          author: "Emily Rodriguez",
          rating: 4,
          date: "3 days ago",
          comment: "Great local theater with reasonable prices. The staff is always friendly and helpful."
        }
      ]
    },
    {
      id: 3,
      name: "Luxury Screens VIP",
      address: "789 Park Place, Uptown, NY 10003",
      phone: "(555) 345-6789",
      coordinates: { lat: 40.7831, lng: -73.9712 },
      distance: "2.1 miles",
      travelTime: "25 min drive",
      rating: 4.8,
      reviewCount: 654,
      screens: 6,
      totalSeats: 900,
      isPremium: true,
      operatingHours: "2:00 PM - 1:00 AM",
      parkingInfo: "Valet parking included",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
      description: `The ultimate luxury cinema experience featuring private screening rooms, gourmet dining, and personalized service. Each auditorium offers premium leather seating and in-seat dining service.`,
      amenities: [
        { name: "Private Screening", icon: "Lock", description: "Exclusive private theater rentals" },
        { name: "In-Seat Dining", icon: "Coffee", description: "Full restaurant menu served to your seat" },
        { name: "Premium Leather", icon: "Armchair", description: "Handcrafted leather recliners" },
        { name: "Valet Service", icon: "Car", description: "Complimentary valet parking" },
        { name: "Bar Service", icon: "Wine", description: "Full bar with craft cocktails" },
        { name: "Concierge", icon: "Bell", description: "Personal concierge service" }
      ],
      specialEvents: [
        {
          name: "Wine & Film Series",
          date: "Every Friday",
          time: "7:00 PM",
          price: "$45",
          description: "Curated film selections paired with premium wines and gourmet appetizers."
        }
      ],
      reviews: [
        {
          author: "David Thompson",
          rating: 5,
          date: "1 day ago",
          comment: "Absolutely incredible experience! The service is impeccable and the food is restaurant quality."
        }
      ]
    },
    {
      id: 4,
      name: "Metro Multiplex",
      address: "321 Broadway, Theater District, NY 10004",
      phone: "(555) 456-7890",
      coordinates: { lat: 40.7580, lng: -73.9855 },
      distance: "0.5 miles",
      travelTime: "8 min walk",
      rating: 4.0,
      reviewCount: 2156,
      screens: 16,
      totalSeats: 3200,
      isPremium: false,
      operatingHours: "9:00 AM - 1:00 AM",
      parkingInfo: "Street parking available",
      image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&h=600&fit=crop",
      description: `The largest multiplex in the theater district, showing the widest selection of current releases. With 16 screens, you'll always find the perfect showtime for any movie.`,
      amenities: [
        { name: "16 Screens", icon: "Monitor", description: "Largest selection of movies and showtimes" },
        { name: "Digital Sound", icon: "Volume2", description: "Advanced digital audio systems" },
        { name: "Stadium Seating", icon: "Armchair", description: "Tiered seating for optimal viewing" },
        { name: "Large Concessions", icon: "Coffee", description: "Extensive food and beverage options" },
        { name: "Arcade", icon: "Gamepad2", description: "Gaming area for pre-show entertainment" },
        { name: "Accessibility", icon: "Accessibility", description: "Full wheelchair accessibility" }
      ],
      specialEvents: [
        {
          name: "Student Night",
          date: "Every Wednesday",
          time: "All Day",
          price: "$8",
          description: "Special student pricing with valid ID. All movies, all day."
        }
      ],
      reviews: [
        {
          author: "Lisa Park",
          rating: 4,
          date: "5 days ago",
          comment: "Great selection of movies and convenient location. Can get crowded on weekends but worth it."
        }
      ]
    },
    {
      id: 5,
      name: "Indie Film House",
      address: "567 Greenwich Village, NY 10005",
      phone: "(555) 567-8901",
      coordinates: { lat: 40.7335, lng: -74.0027 },
      distance: "1.8 miles",
      travelTime: "22 min drive",
      rating: 4.6,
      reviewCount: 423,
      screens: 4,
      totalSeats: 480,
      isPremium: false,
      operatingHours: "1:00 PM - 11:00 PM",
      parkingInfo: "Limited street parking",
      image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=600&fit=crop",
      description: `A boutique cinema specializing in independent films, documentaries, and foreign cinema. Perfect for film enthusiasts looking for unique and thought-provoking entertainment.`,
      amenities: [
        { name: "Independent Films", icon: "Film", description: "Curated selection of indie and art films" },
        { name: "Film Discussions", icon: "MessageSquare", description: "Post-screening discussions with filmmakers" },
        { name: "Intimate Setting", icon: "Heart", description: "Cozy theaters with personal atmosphere" },
        { name: "Coffee Bar", icon: "Coffee", description: "Artisanal coffee and light refreshments" },
        { name: "Film Society", icon: "Users", description: "Join our community of film lovers" }
      ],
      specialEvents: [
        {
          name: "Director\'s Spotlight",
          date: "First Sunday of each month",
          time: "3:00 PM",
          price: "$15",
          description: "Featured director presents their latest work with Q&A session."
        }
      ],
      reviews: [
        {
          author: "Alex Rivera",
          rating: 5,
          date: "1 week ago",
          comment: "Love this place! Great selection of films you won't find anywhere else. The discussions are fantastic."
        }
      ]
    },
    {
      id: 6,
      name: "Family Fun Cinema",address: "890 Suburban Plaza, Queens, NY 10006",phone: "(555) 678-9012",
      coordinates: { lat: 40.7282, lng: -73.7949 },
      distance: "12.3 miles",travelTime: "35 min drive",rating: 4.3,reviewCount: 1089,screens: 10,totalSeats: 2000,isPremium: false,operatingHours: "10:00 AM - 10:00 PM",parkingInfo: "Free parking - 500 spaces",image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&h=600&fit=crop",
      description: `A family-friendly cinema with special amenities for children and parents. Features cry rooms, birthday party packages, and discounted family pricing.`,
      amenities: [
        { name: "Family Pricing", icon: "Users", description: "Special discounts for families" },
        { name: "Kids\' Area", icon: "Baby", description: "Dedicated play area for children" },
        { name: "Birthday Parties", icon: "Gift", description: "Complete birthday party packages" },
        { name: "Cry Room", icon: "Volume", description: "Soundproof room for parents with babies" },
        { name: "Healthy Snacks", icon: "Apple", description: "Nutritious snack options for kids" },
        { name: "Free Parking", icon: "Car", description: "Ample free parking available" }
      ],
      specialEvents: [
        {
          name: "Saturday Morning Cartoons",date: "Every Saturday",time: "10:00 AM",price: "$5",description: "Classic and new animated films for the whole family."
        }
      ],
      reviews: [
        {
          author: "Jennifer Martinez",rating: 4,date: "4 days ago",comment: "Perfect for families! The kids love it here and the prices are very reasonable."
        }
      ]
    }
  ];

  const [filteredTheaters, setFilteredTheaters] = useState(theaters);

  useEffect(() => {
    let filtered = theaters;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered?.filter(theater =>
        theater?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
        theater?.address?.toLowerCase()?.includes(searchQuery?.toLowerCase())
      );
    }

    // Apply other filters
    if (filters?.premiumOnly) {
      filtered = filtered?.filter(theater => theater?.isPremium);
    }

    if (filters?.amenities?.length > 0) {
      filtered = filtered?.filter(theater =>
        filters?.amenities?.some(amenityId =>
          theater?.amenities?.some(amenity =>
            amenity?.name?.toLowerCase()?.includes(amenityId) ||
            amenityId === 'imax' && amenity?.name?.includes('IMAX') ||
            amenityId === 'dolby' && amenity?.name?.includes('Dolby') ||
            amenityId === 'recliner' && amenity?.name?.includes('Recliner') ||
            amenityId === 'parking' && amenity?.name?.includes('Parking') ||
            amenityId === 'food' && amenity?.name?.includes('Food') ||
            amenityId === 'accessibility' && amenity?.name?.includes('Accessibility')
          )
        )
      );
    }

    if (filters?.hasSpecialEvents) {
      filtered = filtered?.filter(theater => theater?.specialEvents && theater?.specialEvents?.length > 0);
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (filters?.sortBy) {
        case 'rating':
          return b?.rating - a?.rating;
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'distance':
        default:
          return parseFloat(a?.distance) - parseFloat(b?.distance);
      }
    });

    setFilteredTheaters(filtered);
  }, [searchQuery, filters]);

  const handleTheaterSelect = (theater) => {
    setSelectedTheater(theater);
  };

  const handleShowDetails = (theater) => {
    setSelectedTheater(theater);
    setShowDetails(true);
  };

  const handleClearFilters = () => {
    setFilters({
      distance: 'all',
      sortBy: 'distance',
      amenities: [],
      premiumOnly: false,
      chainOnly: false,
      independentOnly: false,
      priceRange: [],
      hasSpecialEvents: false,
      hasExclusiveScreenings: false,
      hasPrivateBookings: false
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-cinema text-white py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-8">
              <h1 className="font-display font-bold text-4xl md:text-5xl mb-4">
                Find Your Perfect
                <span className="text-gradient-gold block">Cinema Experience</span>
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                Discover premium theaters, exclusive screenings, and the best movie experiences near you
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search theaters by name or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  className="pl-12 pr-4 py-4 text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder-white/60"
                />
                <Icon
                  name="Search"
                  size={20}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60"
                />
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">{theaters?.length}</div>
                <div className="text-white/80">Theaters</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {theaters?.reduce((sum, theater) => sum + theater?.screens, 0)}
                </div>
                <div className="text-white/80">Screens</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {theaters?.filter(theater => theater?.isPremium)?.length}
                </div>
                <div className="text-white/80">Premium</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {theaters?.filter(theater => theater?.specialEvents && theater?.specialEvents?.length > 0)?.length}
                </div>
                <div className="text-white/80">Special Events</div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            {/* Controls */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 space-y-4 lg:space-y-0">
              <div className="flex items-center space-x-4">
                <h2 className="font-display font-bold text-2xl text-foreground">
                  {filteredTheaters?.length} Theater{filteredTheaters?.length !== 1 ? 's' : ''} Found
                </h2>
                <div className="hidden md:flex items-center space-x-2 text-muted-foreground">
                  <Icon name="MapPin" size={16} />
                  <span className="text-sm">New York City Area</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Button
                  variant={showFilters ? 'default' : 'outline'}
                  size="sm"
                  iconName="Filter"
                  iconPosition="left"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  Filters
                </Button>

                <div className="flex items-center space-x-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    iconName="Grid3X3"
                    onClick={() => setViewMode('grid')}
                    className="w-10 h-10 p-0"
                  />
                  <Button
                    variant={viewMode === 'map' ? 'default' : 'outline'}
                    size="sm"
                    iconName="Map"
                    onClick={() => setViewMode('map')}
                    className="w-10 h-10 p-0"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                <FilterPanel
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Main Content Area */}
              <div className="lg:col-span-3">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredTheaters?.map((theater) => (
                      <div key={theater?.id} onClick={() => handleShowDetails(theater)}>
                        <TheaterCard theater={theater} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <TheaterMap
                    theaters={filteredTheaters}
                    selectedTheater={selectedTheater}
                    onTheaterSelect={handleTheaterSelect}
                  />
                )}

                {filteredTheaters?.length === 0 && (
                  <div className="text-center py-16">
                    <Icon name="MapPin" size={64} color="var(--color-muted-foreground)" className="mx-auto mb-6" />
                    <h3 className="font-display font-bold text-2xl text-foreground mb-4">No Theaters Found</h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      We couldn't find any theaters matching your search criteria. Try adjusting your filters or search terms.
                    </p>
                    <Button
                      variant="outline"
                      iconName="RotateCcw"
                      iconPosition="left"
                      onClick={handleClearFilters}
                    >
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl text-foreground mb-4">
                Why Choose Our Theater Network?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Experience the best in cinema with our carefully curated selection of premium theaters and exclusive partnerships.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Star" size={32} color="var(--color-accent)" />
                </div>
                <h3 className="font-semibold text-xl text-foreground mb-3">Premium Experience</h3>
                <p className="text-muted-foreground">
                  Luxury seating, state-of-the-art technology, and exceptional service at every location.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="MapPin" size={32} color="var(--color-accent)" />
                </div>
                <h3 className="font-semibold text-xl text-foreground mb-3">Convenient Locations</h3>
                <p className="text-muted-foreground">
                  Strategically located theaters with easy access, parking, and public transportation.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Calendar" size={32} color="var(--color-accent)" />
                </div>
                <h3 className="font-semibold text-xl text-foreground mb-3">Special Events</h3>
                <p className="text-muted-foreground">
                  Exclusive screenings, premieres, and special events you won't find anywhere else.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Theater Details Modal */}
      {showDetails && selectedTheater && (
        <TheaterDetails
          theater={selectedTheater}
          onClose={() => setShowDetails(false)}
        />
      )}
      {/* Footer */}
      <footer className="bg-cinema-dark text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-cinema rounded-lg flex items-center justify-center">
                  <Icon name="Film" size={24} color="var(--color-cinema-gold)" />
                </div>
                <div>
                  <span className="font-display font-bold text-xl">CineBook</span>
                  <span className="font-display font-normal text-sm text-accent ml-1">Pro</span>
                </div>
              </div>
              <p className="text-white/70 mb-4 max-w-md">
                Your premier destination for movie tickets and cinema experiences. Discover, book, and enjoy the magic of movies.
              </p>
              <div className="flex items-center space-x-4">
                <Button variant="ghost" size="sm" iconName="Facebook" className="text-white/70 hover:text-white" />
                <Button variant="ghost" size="sm" iconName="Twitter" className="text-white/70 hover:text-white" />
                <Button variant="ghost" size="sm" iconName="Instagram" className="text-white/70 hover:text-white" />
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="/homepage" className="block text-white/70 hover:text-white transition-cinema">Movies</a>
                <a href="/theater-locations" className="block text-white/70 hover:text-white transition-cinema">Theaters</a>
                <a href="/booking-interface" className="block text-white/70 hover:text-white transition-cinema">Book Tickets</a>
                <a href="/user-dashboard" className="block text-white/70 hover:text-white transition-cinema">My Account</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <div className="space-y-2">
                <a href="#" className="block text-white/70 hover:text-white transition-cinema">Help Center</a>
                <a href="#" className="block text-white/70 hover:text-white transition-cinema">Contact Us</a>
                <a href="#" className="block text-white/70 hover:text-white transition-cinema">Terms of Service</a>
                <a href="#" className="block text-white/70 hover:text-white transition-cinema">Privacy Policy</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center">
            <p className="text-white/70">
              © {new Date()?.getFullYear()} CineBook Pro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TheaterLocations;
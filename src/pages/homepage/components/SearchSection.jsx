import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const SearchSection = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const locationOptions = [
    { value: 'downtown', label: 'Downtown Cinema Complex' },
    { value: 'mall', label: 'Westfield Mall Theater' },
    { value: 'plaza', label: 'Grand Plaza Cinemas' },
    { value: 'suburban', label: 'Suburban Movie House' },
    { value: 'imax', label: 'IMAX Theater Center' }
  ];

  const popularSearches = [
    "Dune: Part Two",
    "Oppenheimer",
    "Spider-Man",
    "Avatar",
    "Top Gun: Maverick",
    "Black Panther"
  ];

  const handleSearch = () => {
    if (searchQuery?.trim()) {
      navigate('/movie-details', { 
        state: { 
          searchQuery: searchQuery?.trim(),
          location: selectedLocation,
          date: selectedDate
        }
      });
    }
  };

  const handlePopularSearch = (query) => {
    setSearchQuery(query);
    navigate('/movie-details', { state: { searchQuery: query } });
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Find Your Perfect Movie Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search movies, check showtimes, and book tickets at your favorite theaters
          </p>
        </div>

        {/* Search Form */}
        <div className="max-w-4xl mx-auto">
          <div className="card-cinema p-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
              {/* Movie Search */}
              <div className="lg:col-span-2">
                <Input
                  type="search"
                  placeholder="Search movies, actors, or genres..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e?.target?.value)}
                  onKeyPress={handleKeyPress}
                  className="text-lg"
                />
              </div>

              {/* Location Select */}
              <div>
                <Select
                  placeholder="Select theater"
                  options={locationOptions}
                  value={selectedLocation}
                  onChange={setSelectedLocation}
                  searchable
                />
              </div>

              {/* Date Input */}
              <div>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e?.target?.value)}
                  min={new Date()?.toISOString()?.split('T')?.[0]}
                />
              </div>
            </div>

            {/* Search Button */}
            <div className="flex justify-center">
              <Button
                variant="default"
                size="lg"
                iconName="Search"
                iconPosition="left"
                onClick={handleSearch}
                disabled={!searchQuery?.trim()}
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8"
              >
                Search Movies
              </Button>
            </div>
          </div>
        </div>

        {/* Popular Searches */}
        <div className="max-w-4xl mx-auto mt-8">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">Popular Searches</h3>
            <p className="text-sm text-muted-foreground">Quick access to trending movies</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {popularSearches?.map((search, index) => (
              <button
                key={index}
                onClick={() => handlePopularSearch(search)}
                className="px-4 py-2 bg-muted hover:bg-accent hover:text-accent-foreground rounded-full text-sm font-medium transition-cinema"
              >
                {search}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Film" size={24} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-foreground">250+</div>
            <div className="text-sm text-muted-foreground">Movies Available</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="MapPin" size={24} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-foreground">25+</div>
            <div className="text-sm text-muted-foreground">Theater Locations</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Users" size={24} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-foreground">1M+</div>
            <div className="text-sm text-muted-foreground">Happy Customers</div>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Icon name="Star" size={24} color="var(--color-accent)" />
            </div>
            <div className="text-2xl font-bold text-foreground">4.8</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;
import React from 'react';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const FilterPanel = ({ filters, onFilterChange, onClearFilters }) => {
  const distanceOptions = [
    { value: 'all', label: 'Any Distance' },
    { value: '5', label: 'Within 5 miles' },
    { value: '10', label: 'Within 10 miles' },
    { value: '25', label: 'Within 25 miles' },
    { value: '50', label: 'Within 50 miles' }
  ];

  const sortOptions = [
    { value: 'distance', label: 'Distance' },
    { value: 'rating', label: 'Rating' },
    { value: 'name', label: 'Name' },
    { value: 'price', label: 'Price' }
  ];

  const amenityOptions = [
    { id: 'imax', label: 'IMAX', icon: 'Monitor' },
    { id: 'dolby', label: 'Dolby Atmos', icon: 'Volume2' },
    { id: 'recliner', label: 'Recliner Seats', icon: 'Armchair' },
    { id: 'parking', label: 'Free Parking', icon: 'Car' },
    { id: 'food', label: 'Food Court', icon: 'Coffee' },
    { id: 'accessibility', label: 'Wheelchair Access', icon: 'Accessibility' }
  ];

  const handleAmenityChange = (amenityId, checked) => {
    const updatedAmenities = checked
      ? [...filters?.amenities, amenityId]
      : filters?.amenities?.filter(id => id !== amenityId);
    
    onFilterChange({ ...filters, amenities: updatedAmenities });
  };

  return (
    <div className="card-cinema">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display font-bold text-lg text-foreground">Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={onClearFilters}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      <div className="space-y-6">
        {/* Distance Filter */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Distance</label>
          <Select
            options={distanceOptions}
            value={filters?.distance}
            onChange={(value) => onFilterChange({ ...filters, distance: value })}
            placeholder="Select distance"
          />
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Sort By</label>
          <Select
            options={sortOptions}
            value={filters?.sortBy}
            onChange={(value) => onFilterChange({ ...filters, sortBy: value })}
            placeholder="Sort by"
          />
        </div>

        {/* Theater Type */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Theater Type</label>
          <div className="space-y-3">
            <Checkbox
              label="Premium Theaters"
              checked={filters?.premiumOnly}
              onChange={(e) => onFilterChange({ ...filters, premiumOnly: e?.target?.checked })}
            />
            <Checkbox
              label="Chain Theaters"
              checked={filters?.chainOnly}
              onChange={(e) => onFilterChange({ ...filters, chainOnly: e?.target?.checked })}
            />
            <Checkbox
              label="Independent Theaters"
              checked={filters?.independentOnly}
              onChange={(e) => onFilterChange({ ...filters, independentOnly: e?.target?.checked })}
            />
          </div>
        </div>

        {/* Amenities */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Amenities</label>
          <div className="space-y-3">
            {amenityOptions?.map((amenity) => (
              <div key={amenity?.id} className="flex items-center space-x-3">
                <Checkbox
                  checked={filters?.amenities?.includes(amenity?.id)}
                  onChange={(e) => handleAmenityChange(amenity?.id, e?.target?.checked)}
                />
                <div className="flex items-center space-x-2">
                  <Icon name={amenity?.icon} size={16} color="var(--color-muted-foreground)" />
                  <span className="text-sm text-foreground">{amenity?.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Price Range</label>
          <div className="space-y-3">
            <Checkbox
              label="$ - Budget Friendly"
              checked={filters?.priceRange?.includes('budget')}
              onChange={(e) => {
                const updated = e?.target?.checked
                  ? [...filters?.priceRange, 'budget']
                  : filters?.priceRange?.filter(p => p !== 'budget');
                onFilterChange({ ...filters, priceRange: updated });
              }}
            />
            <Checkbox
              label="$$ - Standard"
              checked={filters?.priceRange?.includes('standard')}
              onChange={(e) => {
                const updated = e?.target?.checked
                  ? [...filters?.priceRange, 'standard']
                  : filters?.priceRange?.filter(p => p !== 'standard');
                onFilterChange({ ...filters, priceRange: updated });
              }}
            />
            <Checkbox
              label="$$$ - Premium"
              checked={filters?.priceRange?.includes('premium')}
              onChange={(e) => {
                const updated = e?.target?.checked
                  ? [...filters?.priceRange, 'premium']
                  : filters?.priceRange?.filter(p => p !== 'premium');
                onFilterChange({ ...filters, priceRange: updated });
              }}
            />
          </div>
        </div>

        {/* Special Features */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">Special Features</label>
          <div className="space-y-3">
            <Checkbox
              label="Special Events"
              checked={filters?.hasSpecialEvents}
              onChange={(e) => onFilterChange({ ...filters, hasSpecialEvents: e?.target?.checked })}
            />
            <Checkbox
              label="Exclusive Screenings"
              checked={filters?.hasExclusiveScreenings}
              onChange={(e) => onFilterChange({ ...filters, hasExclusiveScreenings: e?.target?.checked })}
            />
            <Checkbox
              label="Private Bookings"
              checked={filters?.hasPrivateBookings}
              onChange={(e) => onFilterChange({ ...filters, hasPrivateBookings: e?.target?.checked })}
            />
          </div>
        </div>
      </div>
      <div className="mt-6 pt-6 border-t border-border">
        <Button
          variant="default"
          fullWidth
          className="bg-accent text-accent-foreground hover:bg-accent/90"
        >
          Apply Filters
        </Button>
      </div>
    </div>
  );
};

export default FilterPanel;
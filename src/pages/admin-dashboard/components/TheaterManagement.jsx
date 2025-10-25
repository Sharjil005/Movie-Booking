import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TheaterManagement = ({ theaters, onUpdateCapacity, onManageSchedule }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTheaters = theaters?.filter(theater =>
    theater?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    theater?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const getOccupancyColor = (percentage) => {
    if (percentage >= 80) return 'text-error';
    if (percentage >= 60) return 'text-warning';
    return 'text-success';
  };

  const TheaterCard = ({ theater }) => (
    <div className="card-cinema">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h4 className="font-semibold text-foreground">{theater?.name}</h4>
          <p className="text-sm text-muted-foreground mt-1">{theater?.location}</p>
          <div className="flex items-center mt-2 space-x-4">
            <span className="text-sm text-muted-foreground">
              <Icon name="Users" size={16} className="inline mr-1" />
              {theater?.capacity} seats
            </span>
            <span className="text-sm text-muted-foreground">
              <Icon name="Calendar" size={16} className="inline mr-1" />
              {theater?.screens} screens
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Calendar"
            onClick={() => onManageSchedule(theater)}
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="Settings"
            onClick={() => onUpdateCapacity(theater)}
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Today's Occupancy</span>
          <span className={`text-sm font-medium ${getOccupancyColor(theater?.occupancyRate)}`}>
            {theater?.occupancyRate}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{
              width: `${theater?.occupancyRate}%`,
              backgroundColor: theater?.occupancyRate >= 80 ? 'var(--color-error)' :
                             theater?.occupancyRate >= 60 ? 'var(--color-warning)': 'var(--color-success)'
            }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 pt-3 border-t border-border">
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">{theater?.todayShows}</p>
            <p className="text-xs text-muted-foreground">Today's Shows</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">{theater?.totalBookings}</p>
            <p className="text-xs text-muted-foreground">Total Bookings</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground">${theater?.revenue}</p>
            <p className="text-xs text-muted-foreground">Revenue</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card-cinema">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Theater Management</h3>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Add Theater
          </Button>
        </div>

        <div className="mb-6">
          <Input
            type="search"
            placeholder="Search theaters by name or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="max-w-md"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredTheaters?.map((theater) => (
            <TheaterCard key={theater?.id} theater={theater} />
          ))}
        </div>

        {filteredTheaters?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="MapPin" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No theaters found matching your search.</p>
          </div>
        )}
      </div>
      {/* Theater Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Building" size={32} className="mx-auto text-accent mb-2" />
            <p className="text-2xl font-bold text-foreground">{theaters?.length}</p>
            <p className="text-sm text-muted-foreground">Total Theaters</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Monitor" size={32} className="mx-auto text-success mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {theaters?.reduce((sum, t) => sum + t?.screens, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Total Screens</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Users" size={32} className="mx-auto text-warning mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {theaters?.reduce((sum, t) => sum + t?.capacity, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Total Capacity</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="TrendingUp" size={32} className="mx-auto text-error mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {Math.round(theaters?.reduce((sum, t) => sum + t?.occupancyRate, 0) / theaters?.length)}%
            </p>
            <p className="text-sm text-muted-foreground">Avg Occupancy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterManagement;
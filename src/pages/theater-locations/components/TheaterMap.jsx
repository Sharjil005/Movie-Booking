import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TheaterMap = ({ theaters, selectedTheater, onTheaterSelect }) => {
  const [mapView, setMapView] = useState('map');

  const centerCoordinates = selectedTheater 
    ? selectedTheater?.coordinates 
    : { lat: 40.7589, lng: -73.9851 }; // Default to NYC

  const mapUrl = `https://www.google.com/maps?q=${centerCoordinates?.lat},${centerCoordinates?.lng}&z=12&output=embed`;

  return (
    <div className="card-cinema h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg text-foreground">Theater Locations</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant={mapView === 'map' ? 'default' : 'outline'}
            size="sm"
            iconName="Map"
            iconPosition="left"
            onClick={() => setMapView('map')}
          >
            Map
          </Button>
          <Button
            variant={mapView === 'list' ? 'default' : 'outline'}
            size="sm"
            iconName="List"
            iconPosition="left"
            onClick={() => setMapView('list')}
          >
            List
          </Button>
        </div>
      </div>
      {mapView === 'map' ? (
        <div className="relative">
          <div className="w-full h-96 rounded-lg overflow-hidden bg-muted">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Theater Locations Map"
              referrerPolicy="no-referrer-when-downgrade"
              src={mapUrl}
              className="border-0"
            />
          </div>
          
          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-2">
            <div className="flex flex-col space-y-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Plus"
                onClick={() => {}}
                className="w-8 h-8 p-0"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Minus"
                onClick={() => {}}
                className="w-8 h-8 p-0"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Locate"
                onClick={() => {}}
                className="w-8 h-8 p-0"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {theaters?.map((theater) => (
            <div
              key={theater?.id}
              className={`p-3 rounded-lg border cursor-pointer transition-cinema ${
                selectedTheater?.id === theater?.id
                  ? 'border-accent bg-accent/10' :'border-border hover:border-accent/50 hover:bg-muted/50'
              }`}
              onClick={() => onTheaterSelect(theater)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-foreground mb-1">{theater?.name}</h4>
                  <div className="flex items-center space-x-2 text-muted-foreground mb-2">
                    <Icon name="MapPin" size={14} />
                    <span className="text-sm">{theater?.address}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{theater?.travelTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} color="var(--color-accent)" />
                      <span>{theater?.rating}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {theater?.isPremium && (
                    <div className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-semibold">
                      Premium
                    </div>
                  )}
                  <Icon name="ChevronRight" size={16} color="var(--color-muted-foreground)" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Showing {theaters?.length} theaters</span>
          <div className="flex items-center space-x-2">
            <Icon name="Navigation" size={14} />
            <span>Get directions to any location</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterMap;
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const PreferencesSettings = ({ preferences, onUpdatePreferences }) => {
  const [activeSection, setActiveSection] = useState('viewing');
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const handlePreferenceChange = (section, key, value) => {
    setLocalPreferences(prev => ({
      ...prev,
      [section]: {
        ...prev?.[section],
        [key]: value
      }
    }));
  };

  const handleSave = () => {
    onUpdatePreferences(localPreferences);
  };

  const sections = [
    { id: 'viewing', label: 'Viewing Preferences', icon: 'Eye' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' },
    { id: 'privacy', label: 'Privacy & Social', icon: 'Shield' },
    { id: 'accessibility', label: 'Accessibility', icon: 'Accessibility' }
  ];

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Preferences & Settings</h3>
        <Button
          variant="default"
          size="sm"
          iconName="Save"
          iconPosition="left"
          onClick={handleSave}
          className="bg-accent text-accent-foreground"
        >
          Save Changes
        </Button>
      </div>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-64 space-y-2">
          {sections?.map((section) => (
            <button
              key={section?.id}
              onClick={() => setActiveSection(section?.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-cinema text-left ${
                activeSection === section?.id
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <Icon name={section?.icon} size={18} />
              <span className="font-medium">{section?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Viewing Preferences */}
          {activeSection === 'viewing' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-foreground mb-4">Favorite Genres</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['Action', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Animation', 'Documentary']?.map((genre) => (
                    <Checkbox
                      key={genre}
                      label={genre}
                      checked={localPreferences?.viewing?.favoriteGenres?.includes(genre)}
                      onChange={(e) => {
                        const genres = localPreferences?.viewing?.favoriteGenres;
                        const newGenres = e?.target?.checked
                          ? [...genres, genre]
                          : genres?.filter(g => g !== genre);
                        handlePreferenceChange('viewing', 'favoriteGenres', newGenres);
                      }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Preferred Show Times</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {['Morning (9AM-12PM)', 'Afternoon (12PM-5PM)', 'Evening (5PM-8PM)', 'Night (8PM-11PM)']?.map((time) => (
                    <Checkbox
                      key={time}
                      label={time}
                      checked={localPreferences?.viewing?.preferredTimes?.includes(time)}
                      onChange={(e) => {
                        const times = localPreferences?.viewing?.preferredTimes;
                        const newTimes = e?.target?.checked
                          ? [...times, time]
                          : times?.filter(t => t !== time);
                        handlePreferenceChange('viewing', 'preferredTimes', newTimes);
                      }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Theater Preferences</h4>
                <div className="space-y-3">
                  <Input
                    label="Maximum Distance (miles)"
                    type="number"
                    value={localPreferences?.viewing?.maxDistance}
                    onChange={(e) => handlePreferenceChange('viewing', 'maxDistance', e?.target?.value)}
                    className="max-w-xs"
                  />
                  <Checkbox
                    label="Premium theaters only"
                    checked={localPreferences?.viewing?.premiumOnly}
                    onChange={(e) => handlePreferenceChange('viewing', 'premiumOnly', e?.target?.checked)}
                  />
                  <Checkbox
                    label="IMAX preferred"
                    checked={localPreferences?.viewing?.imaxPreferred}
                    onChange={(e) => handlePreferenceChange('viewing', 'imaxPreferred', e?.target?.checked)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeSection === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-foreground mb-4">Email Notifications</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="New movie releases"
                    description="Get notified about new movies in your favorite genres"
                    checked={localPreferences?.notifications?.email?.newMovies}
                    onChange={(e) => handlePreferenceChange('notifications', 'email', {
                      ...localPreferences?.notifications?.email,
                      newMovies: e?.target?.checked
                    })}
                  />
                  <Checkbox
                    label="Booking confirmations"
                    description="Receive email confirmations for your bookings"
                    checked={localPreferences?.notifications?.email?.bookingConfirmations}
                    onChange={(e) => handlePreferenceChange('notifications', 'email', {
                      ...localPreferences?.notifications?.email,
                      bookingConfirmations: e?.target?.checked
                    })}
                  />
                  <Checkbox
                    label="Special offers & promotions"
                    description="Get exclusive deals and promotional offers"
                    checked={localPreferences?.notifications?.email?.promotions}
                    onChange={(e) => handlePreferenceChange('notifications', 'email', {
                      ...localPreferences?.notifications?.email,
                      promotions: e?.target?.checked
                    })}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Push Notifications</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="Showtime reminders"
                    description="Get reminded 1 hour before your show"
                    checked={localPreferences?.notifications?.push?.reminders}
                    onChange={(e) => handlePreferenceChange('notifications', 'push', {
                      ...localPreferences?.notifications?.push,
                      reminders: e?.target?.checked
                    })}
                  />
                  <Checkbox
                    label="Last-minute deals"
                    description="Get notified about discounted tickets"
                    checked={localPreferences?.notifications?.push?.deals}
                    onChange={(e) => handlePreferenceChange('notifications', 'push', {
                      ...localPreferences?.notifications?.push,
                      deals: e?.target?.checked
                    })}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Privacy & Social */}
          {activeSection === 'privacy' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-foreground mb-4">Profile Visibility</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="Public profile"
                    description="Allow others to see your profile and reviews"
                    checked={localPreferences?.privacy?.publicProfile}
                    onChange={(e) => handlePreferenceChange('privacy', 'publicProfile', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Show viewing history"
                    description="Display your watched movies on your profile"
                    checked={localPreferences?.privacy?.showHistory}
                    onChange={(e) => handlePreferenceChange('privacy', 'showHistory', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Allow friend requests"
                    description="Let other users send you friend requests"
                    checked={localPreferences?.privacy?.allowFriendRequests}
                    onChange={(e) => handlePreferenceChange('privacy', 'allowFriendRequests', e?.target?.checked)}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Data & Analytics</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="Personalized recommendations"
                    description="Use viewing history to suggest movies"
                    checked={localPreferences?.privacy?.personalizedRecommendations}
                    onChange={(e) => handlePreferenceChange('privacy', 'personalizedRecommendations', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Usage analytics"
                    description="Help improve the platform with anonymous usage data"
                    checked={localPreferences?.privacy?.analytics}
                    onChange={(e) => handlePreferenceChange('privacy', 'analytics', e?.target?.checked)}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Accessibility */}
          {activeSection === 'accessibility' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-foreground mb-4">Visual Preferences</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="High contrast mode"
                    description="Increase contrast for better visibility"
                    checked={localPreferences?.accessibility?.highContrast}
                    onChange={(e) => handlePreferenceChange('accessibility', 'highContrast', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Large text"
                    description="Increase font size throughout the app"
                    checked={localPreferences?.accessibility?.largeText}
                    onChange={(e) => handlePreferenceChange('accessibility', 'largeText', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Reduce motion"
                    description="Minimize animations and transitions"
                    checked={localPreferences?.accessibility?.reduceMotion}
                    onChange={(e) => handlePreferenceChange('accessibility', 'reduceMotion', e?.target?.checked)}
                  />
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-4">Audio & Subtitles</h4>
                <div className="space-y-3">
                  <Checkbox
                    label="Closed captions preferred"
                    description="Show movies with closed captions when available"
                    checked={localPreferences?.accessibility?.closedCaptions}
                    onChange={(e) => handlePreferenceChange('accessibility', 'closedCaptions', e?.target?.checked)}
                  />
                  <Checkbox
                    label="Audio descriptions"
                    description="Prefer movies with audio descriptions"
                    checked={localPreferences?.accessibility?.audioDescriptions}
                    onChange={(e) => handlePreferenceChange('accessibility', 'audioDescriptions', e?.target?.checked)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreferencesSettings;
import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UserProfile = ({ user, onEditProfile }) => {
  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={user?.avatar}
              alt={user?.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-background flex items-center justify-center">
              <Icon name="Check" size={12} color="white" />
            </div>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">{user?.name}</h2>
            <p className="text-muted-foreground">{user?.email}</p>
            <div className="flex items-center space-x-2 mt-1">
              <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
              <span className="text-sm text-muted-foreground">{user?.location}</span>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Edit"
          iconPosition="left"
          onClick={onEditProfile}
        >
          Edit Profile
        </Button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-accent">{user?.stats?.totalBookings}</div>
          <div className="text-sm text-muted-foreground">Total Bookings</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-accent">{user?.stats?.loyaltyPoints}</div>
          <div className="text-sm text-muted-foreground">Loyalty Points</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-accent">{user?.stats?.favoriteGenre}</div>
          <div className="text-sm text-muted-foreground">Favorite Genre</div>
        </div>
        <div className="text-center p-3 bg-muted/50 rounded-lg">
          <div className="text-2xl font-bold text-accent">{user?.stats?.memberSince}</div>
          <div className="text-sm text-muted-foreground">Member Since</div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
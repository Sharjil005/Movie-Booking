import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoyaltyRewards = ({ loyaltyData, onRedeemPoints, onViewOffers }) => {
  const { points, tier, nextTierPoints, availableRewards, recentEarnings } = loyaltyData;

  const getTierColor = (tierName) => {
    switch (tierName?.toLowerCase()) {
      case 'bronze': return 'text-amber-600';
      case 'silver': return 'text-gray-500';
      case 'gold': return 'text-yellow-500';
      case 'platinum': return 'text-purple-500';
      default: return 'text-muted-foreground';
    }
  };

  const getTierIcon = (tierName) => {
    switch (tierName?.toLowerCase()) {
      case 'bronze': return 'Award';
      case 'silver': return 'Medal';
      case 'gold': return 'Crown';
      case 'platinum': return 'Gem';
      default: return 'Star';
    }
  };

  const progressPercentage = ((points % 1000) / 1000) * 100;

  return (
    <div className="bg-card rounded-lg cinema-shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Loyalty Rewards</h3>
        <Button
          variant="outline"
          size="sm"
          iconName="Gift"
          iconPosition="left"
          onClick={onViewOffers}
        >
          View Offers
        </Button>
      </div>
      {/* Current Status */}
      <div className="bg-gradient-cinema rounded-lg p-4 mb-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-full bg-white/20 ${getTierColor(tier)}`}>
              <Icon name={getTierIcon(tier)} size={24} color="white" />
            </div>
            <div>
              <h4 className="font-semibold text-lg">{tier} Member</h4>
              <p className="text-white/80 text-sm">{points?.toLocaleString()} Points Available</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{points?.toLocaleString()}</div>
            <div className="text-white/80 text-sm">Total Points</div>
          </div>
        </div>

        {/* Progress to Next Tier */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress to next tier</span>
            <span>{nextTierPoints - points} points to go</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
      {/* Available Rewards */}
      <div className="mb-6">
        <h4 className="font-medium text-foreground mb-4">Available Rewards</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableRewards?.map((reward) => (
            <div key={reward?.id} className="border border-border rounded-lg p-4 hover:bg-muted/30 transition-cinema">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Icon name={reward?.icon} size={20} color="var(--color-accent)" />
                  </div>
                  <div>
                    <h5 className="font-medium text-foreground">{reward?.title}</h5>
                    <p className="text-sm text-muted-foreground">{reward?.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Icon name="Star" size={16} color="var(--color-accent)" />
                  <span className="font-medium text-accent">{reward?.pointsCost} points</span>
                </div>
                <Button
                  variant={points >= reward?.pointsCost ? 'default' : 'ghost'}
                  size="sm"
                  disabled={points < reward?.pointsCost}
                  onClick={() => onRedeemPoints(reward?.id)}
                  className={points >= reward?.pointsCost ? 'bg-accent text-accent-foreground' : ''}
                >
                  {points >= reward?.pointsCost ? 'Redeem' : 'Not Enough'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Recent Earnings */}
      <div>
        <h4 className="font-medium text-foreground mb-4">Recent Earnings</h4>
        <div className="space-y-3">
          {recentEarnings?.map((earning) => (
            <div key={earning?.id} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="p-1.5 bg-success/10 rounded-full">
                  <Icon name="Plus" size={14} color="var(--color-success)" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{earning?.description}</p>
                  <p className="text-xs text-muted-foreground">{earning?.date}</p>
                </div>
              </div>
              <div className="text-success font-medium">+{earning?.points}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoyaltyRewards;
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SocialShare = ({ movie }) => {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${window.location?.origin}/movie-details?id=${movie?.id}`;
  const shareText = `Check out "${movie?.title}" - ${movie?.synopsis?.substring(0, 100)}...`;

  const socialPlatforms = [
    {
      name: 'Facebook',
      icon: 'Facebook',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      color: 'text-blue-600'
    },
    {
      name: 'Twitter',
      icon: 'Twitter',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      color: 'text-sky-500'
    },
    {
      name: 'WhatsApp',
      icon: 'MessageCircle',
      url: `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`,
      color: 'text-green-600'
    },
    {
      name: 'LinkedIn',
      icon: 'Linkedin',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      color: 'text-blue-700'
    }
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard?.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleSocialShare = (platform) => {
    window.open(platform?.url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="bg-card rounded-lg p-6 cinema-shadow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
          <Icon name="Share2" size={20} className="text-accent" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Share this movie</h3>
          <p className="text-sm text-muted-foreground">Let your friends know about this amazing film</p>
        </div>
      </div>
      {/* Social Media Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        {socialPlatforms?.map((platform, index) => (
          <button
            key={index}
            onClick={() => handleSocialShare(platform)}
            className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-cinema group"
          >
            <Icon 
              name={platform?.icon} 
              size={20} 
              className={`${platform?.color} group-hover:scale-110 transition-transform`}
            />
            <span className="font-medium text-foreground group-hover:text-accent transition-cinema">
              {platform?.name}
            </span>
          </button>
        ))}
      </div>
      {/* Copy Link */}
      <div className="space-y-3">
        <label className="text-sm font-medium text-foreground">Or copy link</label>
        <div className="flex items-center space-x-2">
          <div className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm text-muted-foreground font-mono truncate">
            {shareUrl}
          </div>
          <Button
            variant={copied ? "success" : "outline"}
            size="sm"
            iconName={copied ? "Check" : "Copy"}
            onClick={handleCopyLink}
            className="shrink-0"
          >
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>
      {/* Movie Stats */}
      <div className="border-t border-border pt-6 mt-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-foreground">{movie?.views}</div>
            <div className="text-sm text-muted-foreground">Views</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{movie?.shares}</div>
            <div className="text-sm text-muted-foreground">Shares</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-foreground">{movie?.bookings}</div>
            <div className="text-sm text-muted-foreground">Bookings</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialShare;
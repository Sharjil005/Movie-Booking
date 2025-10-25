import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const GroupBookingPanel = ({ 
  isOpen, 
  onClose, 
  selectedSeats, 
  onInviteFriends, 
  onShareBooking 
}) => {
  const [inviteEmails, setInviteEmails] = useState(['']);
  const [shareMessage, setShareMessage] = useState("Hey! I'm booking movie tickets. Want to join me?");

  const addEmailField = () => {
    if (inviteEmails?.length < 8) {
      setInviteEmails([...inviteEmails, '']);
    }
  };

  const removeEmailField = (index) => {
    if (inviteEmails?.length > 1) {
      setInviteEmails(inviteEmails?.filter((_, i) => i !== index));
    }
  };

  const updateEmail = (index, value) => {
    const updated = [...inviteEmails];
    updated[index] = value;
    setInviteEmails(updated);
  };

  const handleSendInvites = () => {
    const validEmails = inviteEmails?.filter(email => email?.trim() && email?.includes('@'));
    if (validEmails?.length > 0) {
      onInviteFriends(validEmails, shareMessage);
    }
  };

  const shareOptions = [
    { name: 'WhatsApp', icon: 'MessageCircle', color: 'text-green-500' },
    { name: 'Facebook', icon: 'Facebook', color: 'text-blue-500' },
    { name: 'Twitter', icon: 'Twitter', color: 'text-blue-400' },
    { name: 'Copy Link', icon: 'Link', color: 'text-muted-foreground' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-lg cinema-shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} color="var(--color-accent)" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Group Booking</h3>
              <p className="text-sm text-muted-foreground">
                Invite friends to join your movie experience
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        <div className="p-6 space-y-6">
          {/* Current Selection */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h4 className="font-medium text-foreground mb-2">Current Selection</h4>
            <div className="text-sm text-muted-foreground space-y-1">
              <div>{selectedSeats?.length} seats selected</div>
              <div className="flex flex-wrap gap-1">
                {selectedSeats?.map((seat) => (
                  <span key={seat?.id} className="bg-accent/20 text-accent px-2 py-1 rounded text-xs">
                    {seat?.row}{seat?.number}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Invite by Email */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-foreground">Invite by Email</h4>
              <Button
                variant="ghost"
                size="sm"
                iconName="Plus"
                iconPosition="left"
                onClick={addEmailField}
                disabled={inviteEmails?.length >= 8}
                className="text-accent hover:text-accent/80"
              >
                Add
              </Button>
            </div>
            
            <div className="space-y-3">
              {inviteEmails?.map((email, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    type="email"
                    placeholder="friend@example.com"
                    value={email}
                    onChange={(e) => updateEmail(index, e?.target?.value)}
                    className="flex-1"
                  />
                  {inviteEmails?.length > 1 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      onClick={() => removeEmailField(index)}
                      className="text-destructive hover:text-destructive/80"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4">
              <Input
                label="Personal Message"
                type="text"
                placeholder="Add a personal message..."
                value={shareMessage}
                onChange={(e) => setShareMessage(e?.target?.value)}
                description="This message will be included in the invitation"
              />
            </div>

            <Button
              variant="default"
              fullWidth
              iconName="Send"
              iconPosition="left"
              onClick={handleSendInvites}
              className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Send Invitations
            </Button>
          </div>

          {/* Share Options */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Quick Share</h4>
            <div className="grid grid-cols-2 gap-3">
              {shareOptions?.map((option) => (
                <Button
                  key={option?.name}
                  variant="outline"
                  onClick={() => onShareBooking(option?.name?.toLowerCase())}
                  className="flex items-center justify-center space-x-2 p-4"
                >
                  <Icon name={option?.icon} size={18} className={option?.color} />
                  <span className="font-medium">{option?.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Group Booking Benefits */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
            <h4 className="font-medium text-accent mb-2 flex items-center space-x-2">
              <Icon name="Gift" size={16} />
              <span>Group Benefits</span>
            </h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 10% discount on groups of 6+ people</li>
              <li>• Free popcorn for groups of 8+ people</li>
              <li>• Guaranteed adjacent seating</li>
              <li>• Group check-in with QR code</li>
            </ul>
          </div>

          {/* Active Invitations */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Pending Invitations</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-warning/20 rounded-full flex items-center justify-center">
                    <Icon name="Clock" size={14} color="var(--color-warning)" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">sarah@example.com</div>
                    <div className="text-xs text-muted-foreground">Sent 5 minutes ago</div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="RotateCcw"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Resend
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-success/20 rounded-full flex items-center justify-center">
                    <Icon name="Check" size={14} color="var(--color-success)" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">mike@example.com</div>
                    <div className="text-xs text-muted-foreground">Accepted invitation</div>
                  </div>
                </div>
                <div className="text-xs text-success font-medium">Joined</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupBookingPanel;
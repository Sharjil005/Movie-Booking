import React from 'react';
import Icon from '../../../components/AppIcon';

const BookingProgressBar = ({ currentStep, steps }) => {
  const stepIcons = {
    'Select Movie': 'Film',
    'Choose Theater': 'MapPin',
    'Pick Seats': 'Ticket',
    'Payment': 'CreditCard',
    'Confirmation': 'CheckCircle'
  };

  return (
    <div className="bg-card rounded-lg p-6 cinema-shadow mb-6">
      <div className="flex items-center justify-between">
        {steps?.map((step, index) => {
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;
          const isUpcoming = index > currentStep;

          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center space-y-2">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-cinema ${
                    isCompleted
                      ? 'bg-success text-success-foreground'
                      : isActive
                      ? 'bg-accent text-accent-foreground pulse-gold'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? (
                    <Icon name="Check" size={20} />
                  ) : (
                    <Icon name={stepIcons?.[step]} size={20} />
                  )}
                </div>
                
                <div className="text-center">
                  <div
                    className={`text-sm font-medium transition-cinema ${
                      isActive
                        ? 'text-accent'
                        : isCompleted
                        ? 'text-success' :'text-muted-foreground'
                    }`}
                  >
                    {step}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Step {index + 1}
                  </div>
                </div>
              </div>
              {index < steps?.length - 1 && (
                <div className="flex-1 mx-4">
                  <div
                    className={`h-1 rounded-full transition-cinema ${
                      isCompleted
                        ? 'bg-success'
                        : isActive
                        ? 'bg-gradient-to-r from-accent to-muted' :'bg-muted'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default BookingProgressBar;
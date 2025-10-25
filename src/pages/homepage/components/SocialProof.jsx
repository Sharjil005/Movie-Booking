import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&crop=face",
      rating: 5,
      review: "CineBook Pro made booking tickets so easy! The seat selection interface is intuitive and I love getting personalized movie recommendations.",
      movie: "Dune: Part Two",
      date: "2024-10-01",
      verified: true
    },
    {
      id: 2,
      name: "Michael Chen",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
      rating: 5,
      review: "Best movie booking experience ever! The theater information is detailed and accurate. Saved me so much time finding the perfect showtime.",
      movie: "Oppenheimer",
      date: "2024-09-28",
      verified: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      rating: 5,
      review: "The group booking feature is fantastic! Coordinated a movie night for 8 friends seamlessly. The payment process was smooth and secure.",
      movie: "Spider-Man: Across the Spider-Verse",
      date: "2024-09-25",
      verified: true
    }
  ];

  const stats = [
    {
      icon: "Users",
      value: "1M+",
      label: "Happy Customers",
      description: "Trusted by movie lovers nationwide"
    },
    {
      icon: "Star",
      value: "4.8",
      label: "Average Rating",
      description: "Based on 50K+ reviews"
    },
    {
      icon: "Ticket",
      value: "5M+",
      label: "Tickets Booked",
      description: "Seamless booking experiences"
    },
    {
      icon: "Award",
      value: "15+",
      label: "Industry Awards",
      description: "Recognition for excellence"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      user: "Alex M.",
      action: "booked tickets for",
      movie: "Dune: Part Two",
      theater: "Grand Plaza IMAX",
      time: "2 minutes ago",
      seats: 2
    },
    {
      id: 2,
      user: "Jessica L.",
      action: "rated",
      movie: "Oppenheimer",
      rating: 5,
      time: "5 minutes ago"
    },
    {
      id: 3,
      user: "David K.",
      action: "booked tickets for",
      movie: "Spider-Man",
      theater: "Westfield Cinema",
      time: "8 minutes ago",
      seats: 4
    },
    {
      id: 4,
      user: "Maria S.",
      action: "added to watchlist",
      movie: "Avatar: The Way of Water",
      time: "12 minutes ago"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials?.length]);

  const handleViewReviews = () => {
    navigate('/movie-details', { state: { tab: 'reviews' } });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by Movie Lovers
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join millions of satisfied customers who choose CineBook Pro for their movie experiences
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats?.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} color="var(--color-accent)" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat?.value}</div>
              <div className="font-semibold text-foreground mb-1">{stat?.label}</div>
              <div className="text-sm text-muted-foreground">{stat?.description}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Customer Testimonials */}
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              What Our Customers Say
            </h3>
            
            <div className="card-cinema p-6 relative overflow-hidden">
              <div className="relative z-10">
                {/* Star Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonials?.[currentTestimonial]?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="fill-current text-accent" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                  "{testimonials?.[currentTestimonial]?.review}"
                </blockquote>

                {/* Customer Info */}
                <div className="flex items-center space-x-4">
                  <Image
                    src={testimonials?.[currentTestimonial]?.avatar}
                    alt={testimonials?.[currentTestimonial]?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-semibold text-foreground">
                        {testimonials?.[currentTestimonial]?.name}
                      </h4>
                      {testimonials?.[currentTestimonial]?.verified && (
                        <Icon name="CheckCircle" size={16} className="text-accent" />
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Watched {testimonials?.[currentTestimonial]?.movie} • {testimonials?.[currentTestimonial]?.date}
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Quote Icon */}
              <div className="absolute top-4 right-4 opacity-10">
                <Icon name="Quote" size={48} color="var(--color-accent)" />
              </div>
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? 'bg-accent w-6' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <div className="text-center mt-6">
              <Button
                variant="outline"
                iconName="MessageSquare"
                iconPosition="left"
                onClick={handleViewReviews}
              >
                Read All Reviews
              </Button>
            </div>
          </div>

          {/* Live Activity Feed */}
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Live Activity
            </h3>
            
            <div className="card-cinema p-6">
              <div className="space-y-4">
                {recentActivity?.map((activity) => (
                  <div key={activity?.id} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0 animate-pulse"></div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-foreground">
                        <span className="font-semibold">{activity?.user}</span>
                        <span className="text-muted-foreground"> {activity?.action} </span>
                        <span className="font-semibold">{activity?.movie}</span>
                        {activity?.theater && (
                          <>
                            <span className="text-muted-foreground"> at </span>
                            <span className="font-medium">{activity?.theater}</span>
                          </>
                        )}
                        {activity?.seats && (
                          <span className="text-muted-foreground"> ({activity?.seats} seats)</span>
                        )}
                        {activity?.rating && (
                          <span className="text-muted-foreground"> {activity?.rating} stars</span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {activity?.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <div className="text-sm text-muted-foreground mb-3">
                  Join the community of movie enthusiasts
                </div>
                <Button
                  variant="default"
                  size="sm"
                  iconName="Users"
                  iconPosition="left"
                  onClick={() => navigate('/user-dashboard')}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Create Account
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} />
              <span className="text-sm font-medium">SSL Secured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="CreditCard" size={20} />
              <span className="text-sm font-medium">PCI Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} />
              <span className="text-sm font-medium">Industry Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={20} />
              <span className="text-sm font-medium">24/7 Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
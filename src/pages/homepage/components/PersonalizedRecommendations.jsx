import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PersonalizedRecommendations = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('for-you');

  const categories = [
    { id: 'for-you', label: 'For You', icon: 'User' },
    { id: 'action', label: 'Action', icon: 'Zap' },
    { id: 'comedy', label: 'Comedy', icon: 'Smile' },
    { id: 'drama', label: 'Drama', icon: 'Heart' },
    { id: 'sci-fi', label: 'Sci-Fi', icon: 'Rocket' }
  ];

  const recommendations = {
    'for-you': [
      {
        id: 1,
        title: "The Batman",
        poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop",
        rating: 8.4,
        matchPercentage: 95,
        reason: "Based on your love for superhero movies",
        genre: "Action, Crime",
        duration: "176 min"
      },
      {
        id: 2,
        title: "Everything Everywhere All at Once",
        poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=300&h=450&fit=crop",
        rating: 8.9,
        matchPercentage: 92,
        reason: "Perfect for fans of creative storytelling",
        genre: "Comedy, Drama",
        duration: "139 min"
      },
      {
        id: 3,
        title: "Blade Runner 2049",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=300&h=450&fit=crop",
        rating: 8.6,
        matchPercentage: 88,
        reason: "You enjoyed similar sci-fi films",
        genre: "Sci-Fi, Thriller",
        duration: "164 min"
      }
    ],
    'action': [
      {
        id: 4,
        title: "John Wick: Chapter 4",
        poster: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=450&fit=crop",
        rating: 8.7,
        matchPercentage: 96,
        reason: "High-octane action sequences",
        genre: "Action, Thriller",
        duration: "169 min"
      },
      {
        id: 5,
        title: "Mad Max: Fury Road",
        poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=450&fit=crop",
        rating: 8.8,
        matchPercentage: 94,
        reason: "Intense action and stunning visuals",
        genre: "Action, Adventure",
        duration: "120 min"
      }
    ],
    'comedy': [
      {
        id: 6,
        title: "The Grand Budapest Hotel",
        poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=300&h=450&fit=crop",
        rating: 8.5,
        matchPercentage: 91,
        reason: "Whimsical comedy with great visuals",
        genre: "Comedy, Drama",
        duration: "99 min"
      }
    ],
    'drama': [
      {
        id: 7,
        title: "Parasite",
        poster: "https://images.unsplash.com/photo-1489599904472-84978f312dd2?w=300&h=450&fit=crop",
        rating: 9.0,
        matchPercentage: 97,
        reason: "Award-winning social thriller",
        genre: "Drama, Thriller",
        duration: "132 min"
      }
    ],
    'sci-fi': [
      {
        id: 8,
        title: "Interstellar",
        poster: "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=300&h=450&fit=crop",
        rating: 8.9,
        matchPercentage: 93,
        reason: "Mind-bending space epic",
        genre: "Sci-Fi, Drama",
        duration: "169 min"
      }
    ]
  };

  const currentRecommendations = recommendations?.[activeCategory] || [];

  const handleMovieClick = (movieId) => {
    navigate('/movie-details', { state: { movieId } });
  };

  const handleBookNow = (movieId, e) => {
    e?.stopPropagation();
    navigate('/booking-interface', { state: { movieId } });
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Recommended for You
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover movies tailored to your taste based on your viewing history and preferences
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-cinema font-medium ${
                activeCategory === category?.id
                  ? 'bg-accent text-accent-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-accent/10 hover:text-accent'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.label}</span>
            </button>
          ))}
        </div>

        {/* Recommendations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {currentRecommendations?.map((movie) => (
            <div
              key={movie?.id}
              className="card-cinema group cursor-pointer overflow-hidden"
              onClick={() => handleMovieClick(movie?.id)}
            >
              <div className="flex space-x-4">
                {/* Movie Poster */}
                <div className="relative w-24 h-36 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={movie?.poster}
                    alt={movie?.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Match Percentage Badge */}
                  <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-bold">
                    {movie?.matchPercentage}%
                  </div>
                </div>

                {/* Movie Info */}
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-cinema line-clamp-2">
                      {movie?.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                      <div className="flex items-center space-x-1">
                        <Icon name="Star" size={12} className="fill-current text-accent" />
                        <span>{movie?.rating}</span>
                      </div>
                      <span>•</span>
                      <span>{movie?.duration}</span>
                    </div>
                  </div>

                  {/* Genre */}
                  <div className="text-sm text-muted-foreground">
                    {movie?.genre}
                  </div>

                  {/* Recommendation Reason */}
                  <div className="bg-accent/10 text-accent px-3 py-2 rounded-lg text-sm">
                    <div className="flex items-start space-x-2">
                      <Icon name="Lightbulb" size={14} className="mt-0.5 flex-shrink-0" />
                      <span className="text-xs leading-relaxed">{movie?.reason}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Ticket"
                    iconPosition="left"
                    onClick={(e) => handleBookNow(movie?.id, e)}
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {currentRecommendations?.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Film" size={24} color="var(--color-muted-foreground)" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No recommendations yet
            </h3>
            <p className="text-muted-foreground mb-6">
              Watch a few movies to get personalized recommendations
            </p>
            <Button
              variant="outline"
              iconName="Search"
              iconPosition="left"
              onClick={() => navigate('/movie-details')}
            >
              Browse All Movies
            </Button>
          </div>
        )}

        {/* Personalization Info */}
        <div className="bg-muted/50 rounded-2xl p-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <Icon name="Sparkles" size={20} color="var(--color-accent)" />
            <h3 className="font-semibold text-foreground">Smart Recommendations</h3>
          </div>
          <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
            Our AI analyzes your viewing history, ratings, and preferences to suggest movies you'll love. 
            The more you watch and rate, the better our recommendations become.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedRecommendations;
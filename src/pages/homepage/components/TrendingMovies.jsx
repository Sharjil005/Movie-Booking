import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrendingMovies = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);

  const trendingMovies = [
    {
      id: 1,
      title: "Dune: Part Two",
      poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
      rating: 8.9,
      genre: "Sci-Fi",
      duration: "166 min",
      showTimes: ["10:30 AM", "2:15 PM", "6:00 PM", "9:45 PM"],
      price: "$12.99",
      isNew: true,
      bookings: "15.2K"
    },
    {
      id: 2,
      title: "Oppenheimer",
      poster: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=600&fit=crop",
      rating: 8.7,
      genre: "Biography",
      duration: "180 min",
      showTimes: ["11:00 AM", "3:30 PM", "7:15 PM"],
      price: "$14.99",
      isNew: false,
      bookings: "22.8K"
    },
    {
      id: 3,
      title: "Spider-Man: Across the Spider-Verse",
      poster: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=400&h=600&fit=crop",
      rating: 9.1,
      genre: "Animation",
      duration: "140 min",
      showTimes: ["12:00 PM", "4:30 PM", "8:00 PM"],
      price: "$13.99",
      isNew: true,
      bookings: "18.5K"
    },
    {
      id: 4,
      title: "Avatar: The Way of Water",
      poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
      rating: 8.5,
      genre: "Adventure",
      duration: "192 min",
      showTimes: ["1:00 PM", "5:30 PM", "9:00 PM"],
      price: "$15.99",
      isNew: false,
      bookings: "31.2K"
    },
    {
      id: 5,
      title: "Top Gun: Maverick",
      poster: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=400&h=600&fit=crop",
      rating: 8.8,
      genre: "Action",
      duration: "131 min",
      showTimes: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"],
      price: "$13.99",
      isNew: false,
      bookings: "28.7K"
    },
    {
      id: 6,
      title: "Black Panther: Wakanda Forever",
      poster: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=600&fit=crop",
      rating: 8.3,
      genre: "Action",
      duration: "161 min",
      showTimes: ["12:30 PM", "4:00 PM", "7:30 PM"],
      price: "$14.99",
      isNew: false,
      bookings: "25.1K"
    }
  ];

  const moviesPerPage = 4;
  const totalPages = Math.ceil(trendingMovies?.length / moviesPerPage);
  const currentMovies = trendingMovies?.slice(
    currentPage * moviesPerPage,
    (currentPage + 1) * moviesPerPage
  );

  const handleMovieClick = (movieId) => {
    navigate('/movie-details', { state: { movieId } });
  };

  const handleBookNow = (movieId, e) => {
    e?.stopPropagation();
    navigate('/booking-interface', { state: { movieId } });
  };

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-foreground mb-2">
              Trending Now
            </h2>
            <p className="text-lg text-muted-foreground">
              Most popular movies this week
            </p>
          </div>
          
          <div className="hidden lg:flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              onClick={prevPage}
              disabled={totalPages <= 1}
            />
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              onClick={nextPage}
              disabled={totalPages <= 1}
            />
          </div>
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {currentMovies?.map((movie) => (
            <div
              key={movie?.id}
              className="movie-card group cursor-pointer"
              onClick={() => handleMovieClick(movie?.id)}
            >
              {/* Movie Poster */}
              <div className="relative aspect-poster mb-4 overflow-hidden rounded-lg">
                <Image
                  src={movie?.poster}
                  alt={movie?.title}
                  className="movie-poster w-full h-full object-cover"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="default"
                    size="sm"
                    iconName="Play"
                    iconPosition="left"
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Watch Trailer
                  </Button>
                </div>

                {/* New Badge */}
                {movie?.isNew && (
                  <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-semibold">
                    NEW
                  </div>
                )}

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center space-x-1">
                  <Icon name="Star" size={12} className="fill-current text-accent" />
                  <span>{movie?.rating}</span>
                </div>
              </div>

              {/* Movie Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-accent transition-cinema line-clamp-2">
                    {movie?.title}
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                    <span>{movie?.genre}</span>
                    <span>•</span>
                    <span>{movie?.duration}</span>
                  </div>
                </div>

                {/* Show Times */}
                <div className="flex flex-wrap gap-1">
                  {movie?.showTimes?.slice(0, 3)?.map((time, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                    >
                      {time}
                    </span>
                  ))}
                  {movie?.showTimes?.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                      +{movie?.showTimes?.length - 3} more
                    </span>
                  )}
                </div>

                {/* Price and Booking Stats */}
                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-accent">
                    {movie?.price}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {movie?.bookings} bookings
                  </div>
                </div>

                {/* Book Now Button */}
                <Button
                  variant="default"
                  fullWidth
                  iconName="Ticket"
                  iconPosition="left"
                  onClick={(e) => handleBookNow(movie?.id, e)}
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="flex lg:hidden items-center justify-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronLeft"
            onClick={prevPage}
            disabled={totalPages <= 1}
          />
          <span className="text-sm text-muted-foreground">
            {currentPage + 1} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            iconName="ChevronRight"
            onClick={nextPage}
            disabled={totalPages <= 1}
          />
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Button
            variant="outline"
            size="lg"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => navigate('/movie-details')}
          >
            View All Movies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TrendingMovies;
import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Image from '../../../components/AppImage';

const MovieManagement = ({ movies, onAddMovie, onEditMovie, onDeleteMovie }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const filteredMovies = movies?.filter(movie =>
    movie?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    movie?.genre?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const getStatusColor = (status) => {
    const colors = {
      'now-showing': 'bg-success/10 text-success',
      'coming-soon': 'bg-warning/10 text-warning',
      'ended': 'bg-error/10 text-error'
    };
    return colors?.[status] || 'bg-muted/10 text-muted-foreground';
  };

  const MovieCard = ({ movie }) => (
    <div className="card-cinema group">
      <div className="flex space-x-4">
        <div className="flex-shrink-0">
          <Image
            src={movie?.poster}
            alt={movie?.title}
            className="w-20 h-28 object-cover rounded-lg"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-foreground group-hover:text-accent transition-cinema">
                {movie?.title}
              </h4>
              <p className="text-sm text-muted-foreground mt-1">{movie?.genre} • {movie?.duration} min</p>
              <p className="text-sm text-muted-foreground mt-1">Rating: {movie?.rating}/10</p>
              <div className="flex items-center mt-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(movie?.status)}`}>
                  {movie?.status?.replace('-', ' ')?.toUpperCase()}
                </span>
                <span className="ml-3 text-sm text-muted-foreground">
                  {movie?.totalBookings} bookings
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant="ghost"
                size="sm"
                iconName="Edit"
                onClick={() => onEditMovie(movie)}
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Trash2"
                onClick={() => onDeleteMovie(movie)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card-cinema">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Movie Management</h3>
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowAddForm(true)}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Add Movie
          </Button>
        </div>

        <div className="mb-6">
          <Input
            type="search"
            placeholder="Search movies by title or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="max-w-md"
          />
        </div>

        <div className="grid gap-4">
          {filteredMovies?.map((movie) => (
            <MovieCard key={movie?.id} movie={movie} />
          ))}
        </div>

        {filteredMovies?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="Film" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No movies found matching your search.</p>
          </div>
        )}
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Film" size={32} className="mx-auto text-accent mb-2" />
            <p className="text-2xl font-bold text-foreground">{movies?.length}</p>
            <p className="text-sm text-muted-foreground">Total Movies</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Play" size={32} className="mx-auto text-success mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {movies?.filter(m => m?.status === 'now-showing')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Now Showing</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Clock" size={32} className="mx-auto text-warning mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {movies?.filter(m => m?.status === 'coming-soon')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Coming Soon</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieManagement;
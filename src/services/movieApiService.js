import axios from 'axios';

// Alternative movie APIs that are free and don't require registration
class MovieApiService {
  constructor() {
    // Using OMDb API (Open Movie Database) - Free, no registration required
    this.omdbApi = axios.create({
      baseURL: 'https://www.omdbapi.com',
      params: {
        apikey: 'trilogy', // Free API key that works
      },
    });
  }

  // Get movie by title
  async getMovieByTitle(title) {
    try {
      const response = await this.omdbApi.get('/', {
        params: { t: title }
      });
      
      if (response.data.Response === 'True') {
        return this.formatOMDbMovie(response.data);
      }
      throw new Error('Movie not found');
    } catch (error) {
      console.error('Error fetching movie:', error);
      throw error;
    }
  }

  // Get movie by IMDB ID
  async getMovieById(imdbId) {
    try {
      const response = await this.omdbApi.get('/', {
        params: { i: imdbId }
      });
      
      if (response.data.Response === 'True') {
        return this.formatOMDbMovie(response.data);
      }
      throw new Error('Movie not found');
    } catch (error) {
      console.error('Error fetching movie:', error);
      throw error;
    }
  }

  // Search movies
  async searchMovies(query) {
    try {
      const response = await this.omdbApi.get('/', {
        params: { s: query }
      });
      
      if (response.data.Response === 'True') {
        return response.data.Search.map(movie => this.formatOMDbMovie(movie));
      }
      return [];
    } catch (error) {
      console.error('Error searching movies:', error);
      return [];
    }
  }

  // Format OMDb movie data to match your app's structure
  formatOMDbMovie(movie) {
    return {
      id: movie.imdbID,
      title: movie.Title,
      year: movie.Year,
      rated: movie.Rated,
      released: movie.Released,
      runtime: movie.Runtime,
      genre: movie.Genre,
      director: movie.Director,
      writer: movie.Writer,
      actors: movie.Actors,
      plot: movie.Plot,
      language: movie.Language,
      country: movie.Country,
      awards: movie.Awards,
      poster: movie.Poster,
      ratings: movie.Ratings,
      metascore: movie.Metascore,
      imdbRating: movie.imdbRating,
      imdbVotes: movie.imdbVotes,
      imdbID: movie.imdbID,
      type: movie.Type,
      dvd: movie.DVD,
      boxOffice: movie.BoxOffice,
      production: movie.Production,
      website: movie.Website,
      // Map to your app's expected format
      synopsis: movie.Plot,
      posterImage: movie.Poster,
      backdropImage: movie.Poster, // OMDb doesn't have backdrop, using poster
      rating: parseFloat(movie.imdbRating) || 0,
      releaseYear: movie.Year,
      duration: movie.Runtime,
      rating_certificate: movie.Rated,
      reviews: movie.imdbVotes ? parseInt(movie.imdbVotes.replace(/,/g, '')) : 0,
      cast: movie.Actors ? movie.Actors.split(', ') : [],
      trailerUrl: null, // OMDb doesn't provide trailers
      trailerEmbedUrl: null,
    };
  }

  // Get popular movies (using a predefined list)
  async getPopularMovies() {
    const popularMovies = [
      'The Dark Knight',
      'Inception',
      'Interstellar',
      'Pulp Fiction',
      'The Godfather',
      'Forrest Gump',
      'The Matrix',
      'Goodfellas',
      'The Lord of the Rings: The Fellowship of the Ring',
      'Star Wars: Episode IV - A New Hope'
    ];

    try {
      const moviePromises = popularMovies.slice(0, 5).map(title => 
        this.getMovieByTitle(title).catch(() => null)
      );
      
      const movies = await Promise.all(moviePromises);
      return movies.filter(movie => movie !== null);
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      return [];
    }
  }

  // Get now playing movies (using recent releases)
  async getNowPlayingMovies() {
    const recentMovies = [
      'Oppenheimer',
      'Barbie',
      'Spider-Man: Across the Spider-Verse',
      'Guardians of the Galaxy Vol. 3',
      'Fast X',
      'The Super Mario Bros. Movie',
      'Avatar: The Way of Water',
      'Top Gun: Maverick',
      'Black Panther: Wakanda Forever',
      'Thor: Love and Thunder'
    ];

    try {
      const moviePromises = recentMovies.slice(0, 5).map(title => 
        this.getMovieByTitle(title).catch(() => null)
      );
      
      const movies = await Promise.all(moviePromises);
      return movies.filter(movie => movie !== null);
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      return [];
    }
  }
}

export default new MovieApiService();








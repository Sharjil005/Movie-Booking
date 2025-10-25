import axios from 'axios';
import { API_CONFIG } from '../config/api';

const TMDB_API_KEY = API_CONFIG.TMDB_API_KEY;
const TMDB_BASE_URL = API_CONFIG.TMDB_BASE_URL;
const TMDB_IMAGE_BASE_URL = API_CONFIG.TMDB_IMAGE_BASE_URL;

class TMDBService {
  constructor() {
    this.api = axios.create({
      baseURL: TMDB_BASE_URL,
      params: {
        api_key: TMDB_API_KEY,
      },
    });
  }

  // Get popular movies
  async getPopularMovies() {
    try {
      const response = await this.api.get('/movie/popular');
      return this.formatMovies(response.data.results);
    } catch (error) {
      console.error('Error fetching popular movies:', error);
      throw error;
    }
  }

  // Get now playing movies
  async getNowPlayingMovies() {
    try {
      const response = await this.api.get('/movie/now_playing');
      return this.formatMovies(response.data.results);
    } catch (error) {
      console.error('Error fetching now playing movies:', error);
      throw error;
    }
  }

  // Get movie details by ID
  async getMovieDetails(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}`);
      return this.formatMovieDetails(response.data);
    } catch (error) {
      console.error('Error fetching movie details:', error);
      throw error;
    }
  }

  // Get movie videos (trailers)
  async getMovieVideos(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}/videos`);
      return this.formatVideos(response.data.results);
    } catch (error) {
      console.error('Error fetching movie videos:', error);
      throw error;
    }
  }

  // Get movie credits (cast and crew)
  async getMovieCredits(movieId) {
    try {
      const response = await this.api.get(`/movie/${movieId}/credits');
      return this.formatCredits(response.data);
    } catch (error) {
      console.error('Error fetching movie credits:', error);
      throw error;
    }
  }

  // Format movies for your app
  formatMovies(movies) {
    return movies.map(movie => ({
      id: movie.id,
      title: movie.title,
      originalTitle: movie.original_title,
      overview: movie.overview,
      posterImage: movie.poster_path ? `${TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}` : null,
      backdropImage: movie.backdrop_path ? `${TMDB_IMAGE_BASE_URL}/w1280${movie.backdrop_path}` : null,
      releaseDate: movie.release_date,
      rating: movie.vote_average,
      voteCount: movie.vote_count,
      genreIds: movie.genre_ids,
      adult: movie.adult,
      originalLanguage: movie.original_language,
      popularity: movie.popularity,
      video: movie.video,
    }));
  }

  // Format detailed movie information
  formatMovieDetails(movie) {
    return {
      id: movie.id,
      title: movie.title,
      originalTitle: movie.original_title,
      tagline: movie.tagline,
      overview: movie.overview,
      posterImage: movie.poster_path ? `${TMDB_IMAGE_BASE_URL}/w500${movie.poster_path}` : null,
      backdropImage: movie.backdrop_path ? `${TMDB_IMAGE_BASE_URL}/w1280${movie.backdrop_path}` : null,
      releaseDate: movie.release_date,
      rating: movie.vote_average,
      voteCount: movie.vote_count,
      genres: movie.genres,
      runtime: movie.runtime,
      budget: movie.budget,
      revenue: movie.revenue,
      status: movie.status,
      adult: movie.adult,
      originalLanguage: movie.original_language,
      productionCompanies: movie.production_companies,
      productionCountries: movie.production_countries,
      spokenLanguages: movie.spoken_languages,
      imdbId: movie.imdb_id,
      homepage: movie.homepage,
    };
  }

  // Format videos (trailers)
  formatVideos(videos) {
    return videos.map(video => ({
      id: video.id,
      key: video.key,
      name: video.name,
      site: video.site,
      type: video.type,
      official: video.official,
      publishedAt: video.published_at,
      youtubeUrl: video.site === 'YouTube' ? `https://www.youtube.com/watch?v=${video.key}` : null,
      youtubeEmbedUrl: video.site === 'YouTube' ? `https://www.youtube.com/embed/${video.key}` : null,
    }));
  }

  // Format credits
  formatCredits(credits) {
    return {
      cast: credits.cast.map(actor => ({
        id: actor.id,
        name: actor.name,
        character: actor.character,
        profileImage: actor.profile_path ? `${TMDB_IMAGE_BASE_URL}/w185${actor.profile_path}` : null,
        order: actor.order,
      })),
      crew: credits.crew.map(member => ({
        id: member.id,
        name: member.name,
        job: member.job,
        department: member.department,
        profileImage: member.profile_path ? `${TMDB_IMAGE_BASE_URL}/w185${member.profile_path}` : null,
      })),
    };
  }

  // Get YouTube trailer URL
  getYouTubeTrailerUrl(videos) {
    const trailer = videos.find(video => 
      video.site === 'YouTube' && 
      video.type === 'Trailer' && 
      video.official
    );
    return trailer ? trailer.youtubeUrl : null;
  }

  // Get YouTube embed URL
  getYouTubeEmbedUrl(videos) {
    const trailer = videos.find(video => 
      video.site === 'YouTube' && 
      video.type === 'Trailer' && 
      video.official
    );
    return trailer ? trailer.youtubeEmbedUrl : null;
  }
}

export default new TMDBService();

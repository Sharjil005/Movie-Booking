import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query,
  orderBy,
  where
} from 'firebase/firestore';
import { db } from '../config/firebase';

export const movieService = {
  // Get all movies
  async getAllMovies() {
    try {
      const moviesRef = collection(db, 'movies');
      const q = query(moviesRef, orderBy('title'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
    } catch (error) {
      console.error('Error fetching movies:', error);
      throw error;
    }
  },

  // Get movie by ID
  async getMovieById(id) {
    try {
      const movieRef = doc(db, 'movies', id);
      const snapshot = await getDoc(movieRef);
      return snapshot.exists() ? { 
        id: snapshot.id, 
        ...snapshot.data() 
      } : null;
    } catch (error) {
      console.error('Error fetching movie:', error);
      throw error;
    }
  },

  // Get movies by genre
  async getMoviesByGenre(genre) {
    try {
      const moviesRef = collection(db, 'movies');
      const q = query(moviesRef, where('genre', 'array-contains', genre));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ 
        id: doc.id, 
        ...doc.data() 
      }));
    } catch (error) {
      console.error('Error fetching movies by genre:', error);
      throw error;
    }
  },

  // Add new movie (admin only)
  async addMovie(movieData) {
    try {
      const moviesRef = collection(db, 'movies');
      const docRef = await addDoc(moviesRef, {
        ...movieData,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      return docRef.id;
    } catch (error) {
      console.error('Error adding movie:', error);
      throw error;
    }
  },

  // Update movie (admin only)
  async updateMovie(id, movieData) {
    try {
      const movieRef = doc(db, 'movies', id);
      await updateDoc(movieRef, {
        ...movieData,
        updatedAt: new Date()
      });
    } catch (error) {
      console.error('Error updating movie:', error);
      throw error;
    }
  },

  // Delete movie (admin only)
  async deleteMovie(id) {
    try {
      const movieRef = doc(db, 'movies', id);
      await deleteDoc(movieRef);
    } catch (error) {
      console.error('Error deleting movie:', error);
      throw error;
    }
  }
};


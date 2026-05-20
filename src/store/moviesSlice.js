import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_KEY = '64405bd2';
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = createAsyncThunk(
  'movies/searchMovies',
  async (searchTerm, { rejectWithValue }) => {
    if (!searchTerm || searchTerm.trim().length < 2) {
      return rejectWithValue('Введите минимум 2 символа');
    }
    
    try {
      const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie&page=1`
      );
      
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }
      
      const data = await response.json();
      
      if (data.Response === 'False') {
        if (data.Error === 'Too many results.') {
          return rejectWithValue('Слишком много результатов. Уточните запрос.');
        }
        if (data.Error === 'Movie not found!') {
          return rejectWithValue('Фильмы не найдены');
        }
        return rejectWithValue(data.Error);
      }
      
      return data.Search || [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchMovieDetails = createAsyncThunk(
  'movies/fetchMovieDetails',
  async (imdbID, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      
      if (!response.ok) {
        throw new Error('Ошибка сети');
      }
      
      const data = await response.json();
      
      if (data.Response === 'False') {
        return rejectWithValue(data.Error);
      }
      
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const loadFavoritesFromStorage = () => {
  const saved = localStorage.getItem('favorites');
  return saved ? JSON.parse(saved) : [];
};

const saveFavoritesToStorage = (favorites) => {
  localStorage.setItem('favorites', JSON.stringify(favorites));
};

const initialState = {
  searchResults: [],
  favorites: loadFavoritesFromStorage(),
  selectedMovie: null,
  loading: false,
  error: null,
  searchTerm: ''
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    clearError: (state) => {
      state.error = null;
    },
    addToFavorites: (state, action) => {
      const movie = action.payload;
      const exists = state.favorites.some(m => m.imdbID === movie.imdbID);
      if (!exists) {
        state.favorites.push(movie);
        saveFavoritesToStorage(state.favorites);
      }
    },
    removeFromFavorites: (state, action) => {
      state.favorites = state.favorites.filter(m => m.imdbID !== action.payload);
      saveFavoritesToStorage(state.favorites);
    },
    clearSelectedMovie: (state) => {
      state.selectedMovie = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
        state.error = null;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка поиска';
        state.searchResults = [];
      })
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMovie = action.payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Ошибка загрузки деталей';
      });
  }
});

export const {
  setSearchTerm,
  clearSearchResults,
  clearError,
  addToFavorites,
  removeFromFavorites,
  clearSelectedMovie
} = moviesSlice.actions;

export default moviesSlice.reducer;
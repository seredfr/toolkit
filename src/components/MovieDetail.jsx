import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieDetails, clearSelectedMovie, addToFavorites, removeFromFavorites } from '../store/moviesSlice';

function MovieDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedMovie, loading, error, favorites } = useSelector((state) => state.movies);
  
  const isFavorite = selectedMovie 
    ? favorites.some(m => m.imdbID === selectedMovie.imdbID)
    : false;

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
    return () => {
      dispatch(clearSelectedMovie());
    };
  }, [dispatch, id]);

  const handleFavoriteClick = () => {
    if (!selectedMovie) return;
    if (isFavorite) {
      dispatch(removeFromFavorites(selectedMovie.imdbID));
    } else {
      const movieForFavorites = {
        imdbID: selectedMovie.imdbID,
        Title: selectedMovie.Title,
        Year: selectedMovie.Year,
        Poster: selectedMovie.Poster
      };
      dispatch(addToFavorites(movieForFavorites));
    }
  };

  if (loading) return <div className="loader">Загрузка...</div>;
  if (error) return <div className="error">Ошибка: {error}</div>;
  if (!selectedMovie) return null;

  const posterUrl = selectedMovie.Poster !== 'N/A'
    ? selectedMovie.Poster
    : 'https://via.placeholder.com/300x450?text=No+Poster';

  return (
    <div className="movie-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>
      
      <div className="detail-container">
        <div className="detail-poster">
          <img src={posterUrl} alt={selectedMovie.Title} />
        </div>
        
        <div className="detail-info">
          <h1>{selectedMovie.Title} ({selectedMovie.Year})</h1>
          <p><strong>Рейтинг:</strong> ⭐ {selectedMovie.imdbRating} / 10</p>
          <p><strong>Жанр:</strong> {selectedMovie.Genre}</p>
          <p><strong>Продолжительность:</strong> {selectedMovie.Runtime}</p>
          <p><strong>Режиссер:</strong> {selectedMovie.Director}</p>
          <p><strong>Актеры:</strong> {selectedMovie.Actors}</p>
          <p><strong>Сюжет:</strong> {selectedMovie.Plot}</p>
          
          <button 
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavoriteClick}
          >
            {isFavorite ? '❤️ В избранном' : '🤍 Добавить в избранное'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
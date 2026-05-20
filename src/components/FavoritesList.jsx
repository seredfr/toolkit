import { useSelector } from 'react-redux';
import MovieCard from './MovieCard';

function FavoritesList() {
  const favorites = useSelector((state) => state.movies.favorites);

  if (favorites.length === 0) {
    return (
      <div className="empty">
        Нет фильмов в избранном.
      </div>
    );
  }

  return (
    <div className="movies-grid">
      {favorites.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default FavoritesList;
import { useSelector } from 'react-redux';
import MovieCard from './MovieCard';

function MovieList() {
  const { searchResults, loading, error } = useSelector((state) => state.movies);

  if (loading) {
    return <div className="loader">Загрузка...</div>;
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>;
  }

  if (searchResults.length === 0) {
    return <div className="empty">Введите название фильма для поиска</div>;
  }

  return (
    <div className="movies-grid">
      {searchResults.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
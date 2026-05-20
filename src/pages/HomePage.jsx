import SearchBar from '../components/SearchBar';
import MovieList from '../components/MovieList';

function HomePage() {
  return (
    <div className="page">
      <h1>Поиск фильмов</h1>
      <SearchBar />
      <MovieList />
    </div>
  );
}

export default HomePage;
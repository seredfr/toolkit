import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies, setSearchTerm } from '../store/moviesSlice';

function SearchBar() {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.movies.searchTerm);
  const [inputValue, setInputValue] = useState(searchTerm);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch(setSearchTerm(inputValue));
      dispatch(searchMovies(inputValue));
    }
  };

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Введите название фильма(англ)..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button type="submit">Найти</button>
    </form>
  );
}

export default SearchBar;
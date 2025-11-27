import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Movie() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("data");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  // ⭐ Movie fetcher
  const fetchMovies = async (movieName) => {
    try {
      const { data } = await axios.get(
        `https://www.omdbapi.com/?apikey=1788bb35&s=${movieName}`
      );
      setMovies(data.Search || []);
      setFiltered(data.Search || []);
      console.log(data.Search);
      
    } catch {
      console.log("Error fetching movies:");
    }
  };

  // ⭐ First Load
  useEffect(() => {
    if (movies.length === 0) {
      fetchMovies("avengers");
    } else {
      setFiltered(movies);
    }
  }, []);

  // ⭐ Save Movies
  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(movies));
  }, [movies]);

  // ⭐ Live Search Filter
  const handleFilter = (value) => {
    setSearch(value);

    const result = movies.filter((m) =>
      m.Title.toLowerCase().includes(value.toLowerCase())
    );
    setFiltered(result);
  };

  // ⭐ API Search
  const handleSearch = () => {
    if (!search.trim()) return;
    fetchMovies(search);
  };

  return (
    <div className="movie-page">
      <h1 className="center">Movie List</h1>

      {/* Search bar */}
      <div className="input-field">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => handleFilter(e.target.value)}
        />

        <button onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-four-cols container movie-box">
        {filtered.length > 0 ? (
          filtered.map((m) => (
            <NavLink key={m.imdbID} to={`/movie/${m.imdbID}`} className="movie-card">
              <img src={m.Poster} alt={m.Title} className="img" />
              <p className="title">{m.Title}</p>
            </NavLink>
          ))
        ) : (
          <p>No movies found...</p>
        )}
      </div>
    </div>
  );
}

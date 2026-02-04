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
    <div className="w-full mx-auto px-4">
      <h1 className="text-center text-3xl md:text-4xl font-bold mt-6">
        Movie List
      </h1>

      {/* Search bar */}
      <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto my-6">
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => handleFilter(e.target.value)}
          className="w-full border-2 border-black rounded px-4 py-2 focus:outline-none"
        />

        <button
          onClick={handleSearch}
          className="w-full sm:w-[120px] px-6 py-2 bg-amber-500 hover:bg-amber-600 transition rounded font-semibold"
        >
          Search
        </button>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {filtered.length > 0 ? (
          filtered.map((m) => (
            <NavLink
              key={m.imdbID}
              to={`/movie/${m.imdbID}`}
              className="bg-white shadow-lg rounded-lg p-4 hover:scale-105 transition"
            >
              <img
                src={m.Poster}
                alt={m.Title}
                className="w-full h-[260px] object-cover rounded"
              />

              <p className="mt-3 text-center text-base font-medium">
                {m.Title}
              </p>
              
            </NavLink>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No movies found...
          </p>
        )}
      </div>
    </div>

  );
}

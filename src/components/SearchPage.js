import { useState } from "react";
import { Link } from "react-router-dom";
import { searchMovies } from "../api/omdb";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [type, setType] = useState(""); // movie, series, episode
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  // Function to search movies
  const handleSearch = async (newPage = 1) => {
    if (!query) return;

    try {
      const data = await searchMovies(query, newPage, type);
      console.log("API Response:", data); // debug log

      if (data.Response === "True") {
        setMovies(data.Search);
        setPage(newPage);
        setTotalResults(parseInt(data.totalResults));
        console.log(
          "Page:", newPage,
          "Total Results:", data.totalResults,
          "Total Pages:", Math.ceil(parseInt(data.totalResults) / 10)
        );
      } else {
        setMovies([]);
        setPage(1);
        setTotalResults(0);
        alert(data.Error || "No movies found");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong!");
    }
  };

  const totalPages = totalResults ? Math.ceil(totalResults / 10) : 0;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-4">Movie Search</h1>

      {/* Search bar */}
      <div className="flex mb-4 gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search movies..."
          className="border p-2 flex-grow"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2"
        >
          <option value="">All</option>
          <option value="movie">Movie</option>
          <option value="series">Series</option>
          <option value="episode">Episode</option>
        </select>
        <button
          onClick={() => handleSearch(1)}
          className="bg-blue-600 text-white px-4 py-2"
        >
          Search
        </button>
      </div>

      {/* Movies grid */}
      {movies.length > 0 ? (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {movies.map((movie) => (
              <Link
                key={movie.imdbID}
                to={`/movie/${movie.imdbID}`}
                className="border p-2 hover:shadow-lg transition"
              >
                <img
                  src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Image"}
                  alt={movie.Title}
                  className="w-full h-48 object-cover mb-2"
                />
                <h2 className="font-bold">{movie.Title}</h2>
                <p>{movie.Year}</p>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-4 mt-4">
              <button
                onClick={() => handleSearch(page - 1)}
                disabled={page === 1}
                className="bg-gray-300 px-4 py-2 disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => handleSearch(page + 1)}
                disabled={page === totalPages}
                className="bg-gray-300 px-4 py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <p>No movies to display. Try searching above.</p>
      )}
    </div>
  );
}
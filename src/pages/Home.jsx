import { useEffect, useState } from "react";
import { searchMovies } from "../api/omdb";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [query, setQuery] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await searchMovies(query, page, type);
        if (data.Response === "True") {
          setMovies(data.Search);
          setError("");
        } else {
          setMovies([]);
          setError(data.Error);
        }
      } catch {
        setError("Failed to fetch movies");
      }
    };

    fetchMovies();
  }, [query, page, type]);

  return (
    <div className="p-6">
      <SearchBar
        onSearch={(q) => {
          setQuery(q);
          setPage(1);
        }}
        onTypeChange={(t) => {
          setType(t);
          setPage(1);
        }}
      />

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      {movies.length > 0 && <Pagination page={page} setPage={setPage} />}
    </div>
  );
}
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails } from "../api/omdb";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const data = await getMovieDetails(id);
      setMovie(data);
    };
    fetchMovie();
  }, [id]);

  if (!movie) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4">
      <Link to="/" className="text-blue-600 mb-4 inline-block">
        &larr; Back to search
      </Link>
      <div className="flex flex-col md:flex-row gap-4">
        <img src={movie.Poster} alt={movie.Title} className="w-64" />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
          <p><strong>Year:</strong> {movie.Year}</p>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Cast:</strong> {movie.Actors}</p>
          <p className="mt-2">{movie.Plot}</p>
          <p className="mt-2"><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
        </div>
      </div>
    </div>
  );
}
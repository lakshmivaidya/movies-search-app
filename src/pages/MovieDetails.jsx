import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../api/omdb";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    getMovieDetails(id).then(setMovie);
  }, [id]);

  if (!movie) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 grid md:grid-cols-2 gap-6">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-full rounded"
      />
      <div>
        <h1 className="text-3xl font-bold mb-2">{movie.Title}</h1>
        <p><strong>Year:</strong> {movie.Year}</p>
        <p><strong>Genre:</strong> {movie.Genre}</p>
        <p><strong>Actors:</strong> {movie.Actors}</p>
        <p className="mt-4">{movie.Plot}</p>
        <p className="mt-2"><strong>IMDB Rating:</strong> {movie.imdbRating}</p>
      </div>
    </div>
  );
}
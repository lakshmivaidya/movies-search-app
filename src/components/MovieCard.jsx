import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="border rounded p-3 hover:shadow-lg">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300"}
          alt={movie.Title}
          className="h-72 w-full object-cover mb-2"
        />
        <h3 className="font-bold">{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </Link>
  );
}
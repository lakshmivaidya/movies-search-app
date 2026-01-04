export default function SearchBar({ onSearch, onTypeChange }) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      <input
        type="text"
        placeholder="Search movies..."
        className="p-2 border rounded w-full"
        onChange={(e) => onSearch(e.target.value)}
      />

      <select
        className="p-2 border rounded"
        onChange={(e) => onTypeChange(e.target.value)}
      >
        <option value="">All</option>
        <option value="movie">Movies</option>
        <option value="series">Series</option>
        <option value="episode">Episodes</option>
      </select>
    </div>
  );
}
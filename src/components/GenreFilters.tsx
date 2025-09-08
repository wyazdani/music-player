import { type FC } from "react";

type Props = {
  list: string[];
  selectedGenres: string[];
  handleGenreToggle: (genres: string) => void;
  clearFilters: () => void;
};

const GenreFilters: FC<Props> = ({
  list,
  selectedGenres,
  handleGenreToggle,
  clearFilters,
}) => {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Filter by Genre</h2>
      <div className="flex flex-wrap gap-2">
        {list.map((genre: string) => (
          <button
            key={genre}
            onClick={() => handleGenreToggle(genre)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 text-white ${
              selectedGenres.includes(genre)
                ? "bg-gradient-to-r from-pink-500 to-purple-500 shadow-lg scale-105"
                : "bg-gray-500/40 hover:bg-gray-500/60"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
      {selectedGenres.length > 0 && (
        <button
          onClick={clearFilters}
          className="mt-2 text-sm text-pink-400 hover:text-pink-300 underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
};

export default GenreFilters;

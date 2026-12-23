import type { AnimeCardGenresProps } from "../types";

export function AnimeCardGenres({ genres }: AnimeCardGenresProps) {
  if (genres.length === 0) return null;

  return (
    <ul className="anime-card__genres" aria-label="Жанры">
      {genres.map((genre) => (
        <li className="anime-card__genre" key={genre}>{genre}</li>
      ))}
    </ul>
  );
}

import { TextBadge } from "@/shared/ui/text-badge/TextBadge";
import type { AnimeCardGenresProps } from "../types";

export function AnimeCardGenres({ genres }: AnimeCardGenresProps) {
  if (genres.length === 0) return null;

  return (
    <ul className="anime-card__genres" aria-label="Жанры">
      {genres.map((genre) => (
        <li key={genre}>
          <TextBadge text={genre} size="small" opacity={0.72} className="anime-card__genre" />
        </li>
      ))}
    </ul>
  );
}

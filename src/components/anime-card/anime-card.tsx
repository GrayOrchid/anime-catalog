import Link from "next/link";
import { animeStatusLabels, type Anime } from "@/lib/anime/model";
import { TextBadge } from "@/shared/ui/text-badge/TextBadge";
import type { AnimeCardProps } from "./model";
import { AnimeCardDetails } from "./components/anime-card-details";
import { AnimeCardGenres } from "./components/anime-card-genres";
import { AnimeCardImage } from "./components/anime-card-image";
import "./anime-card.css";

export function AnimeCard({ anime, format }: AnimeCardProps) {
  return (
    <article className="anime-card">
      <Link
        className="anime-card__link"
        href={`/anime/${anime.id}`}
        aria-label={`Открыть страницу аниме «${anime.title}»`}
      >
        <div className="anime-card__cover">
          <AnimeCardImage imageUrl={anime.imageUrl} title={anime.title} />
        </div>

        <div className="anime-card__content">
          <div className="anime-card__top">
            <TextBadge text={animeStatusLabels[anime.status]} size="medium" opacity={0.78} className="anime-card__status" />
            {format ? <TextBadge text={format} size="medium" opacity={0.78} className="anime-card__format" /> : null}
          </div>

          <div className="anime-card__footer">
            <h2 className="anime-card__title">{anime.title}</h2>
            <AnimeCardDetails episodes={anime.episodes} studio={anime.studio} />
            <AnimeCardGenres genres={anime.genres} />
          </div>
        </div>
      </Link>
    </article>
  );
}

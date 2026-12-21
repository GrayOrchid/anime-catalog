import Link from "next/link";
import type { AnimeStatus } from "@/lib/anime/model";
import { AnimeCardDetails } from "./components/anime-card-details";
import { AnimeCardGenres } from "./components/anime-card-genres";
import { AnimeCardImage } from "./components/anime-card-image";
import type { AnimeCardProps } from "./types";
import "./anime-card.css";

const statusLabels: Record<AnimeStatus, string> = {
  FINISHED: "Завершён",
  RELEASING: "Выходит",
  NOT_YET_RELEASED: "Ещё не вышел",
  CANCELLED: "Отменён",
  HIATUS: "Приостановлен",
  UNKNOWN: "Статус неизвестен",
};

export function AnimeCard({ anime }: AnimeCardProps) {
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
          <h2 className="anime-card__title">{anime.title}</h2>
          <p className="anime-card__status">{statusLabels[anime.status]}</p>
          <AnimeCardDetails episodes={anime.episodes} studio={anime.studio} />
          <AnimeCardGenres genres={anime.genres} />
        </div>
      </Link>
    </article>
  );
}

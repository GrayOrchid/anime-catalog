import Link from "next/link";
import type { AnimeFormat, AnimeStatus } from "@/lib/anime/model";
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

const formatLabels: Record<AnimeFormat, string> = {
  TV: "TV",
  TV_SHORT: "TV Short",
  MOVIE: "Фильм",
  SPECIAL: "Спецвыпуск",
  OVA: "OVA",
  ONA: "ONA",
  MUSIC: "Музыка",
  MANGA: "Манга",
  NOVEL: "Ранобэ",
  ONE_SHOT: "Ваншот",
};

export function AnimeCard({ anime }: AnimeCardProps) {
  const backgroundImage = anime.imageUrl
    ? `url("${anime.imageUrl.replace(/["\\\n\r]/g, "")}")`
    : undefined;

  return (
    <article
      className={`anime-card${backgroundImage ? "" : " anime-card--no-image"}`}
      style={backgroundImage ? { backgroundImage } : undefined}
    >
      <Link
        className="anime-card__link"
        href={`/anime/${anime.id}`}
        aria-label={`Открыть страницу аниме «${anime.title}»`}
      >
        <div className="anime-card__content">
          <div className="anime-card__top">
            <span className="anime-card__status">{statusLabels[anime.status]}</span>
            {anime.format ? (
              <span className="anime-card__format">{formatLabels[anime.format]}</span>
            ) : null}
          </div>

          <div className="anime-card__footer">
            <h2 className="anime-card__title">{anime.title}</h2>
            {(anime.episodes !== null || anime.studio) ? (
              <p className="anime-card__meta">
                {anime.episodes !== null ? `${anime.episodes} эпизодов` : null}
                {anime.episodes !== null && anime.studio ? " · " : null}
                {anime.studio}
              </p>
            ) : null}
            {anime.genres.length > 0 ? (
              <ul className="anime-card__genres" aria-label="Жанры">
                {anime.genres.map((genre) => (
                  <li className="anime-card__genre" key={genre}>{genre}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}

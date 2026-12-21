import Image from "next/image";
import Link from "next/link";
import type { Anime, AnimeStatus } from "@/lib/anime/model";
import "./anime-card.css";

const statusLabels: Record<AnimeStatus, string> = {
  FINISHED: "Завершён",
  RELEASING: "Выходит",
  NOT_YET_RELEASED: "Ещё не вышел",
  CANCELLED: "Отменён",
  HIATUS: "Приостановлен",
  UNKNOWN: "Статус неизвестен",
};

type AnimeCardProps = {
  anime: Anime;
};

export function AnimeCard({ anime }: AnimeCardProps) {
  const imageUrl = anime.imageUrl.trim();

  return (
    <article className="anime-card">
      <Link
        className="anime-card__link"
        href={`/anime/${anime.id}`}
        aria-label={`Открыть страницу аниме «${anime.title}»`}
      >
        <div className="anime-card__cover">
          {imageUrl ? (
            <Image
              className="anime-card__image"
              src={imageUrl}
              alt={`Обложка аниме «${anime.title}»`}
              width={320}
              height={480}
              sizes="(max-width: 40rem) 50vw, (max-width: 70rem) 25vw, 18rem"
              unoptimized
            />
          ) : (
            <span className="anime-card__cover-fallback">Обложка недоступна</span>
          )}
        </div>

        <div className="anime-card__content">
          <h2 className="anime-card__title">{anime.title}</h2>
          <p className="anime-card__status">{statusLabels[anime.status]}</p>

          <dl className="anime-card__details">
            {anime.episodes !== null ? (
              <div className="anime-card__detail">
                <dt>Эпизоды</dt>
                <dd>{anime.episodes} эп.</dd>
              </div>
            ) : null}
            {anime.studio ? (
              <div className="anime-card__detail">
                <dt>Студия</dt>
                <dd>{anime.studio}</dd>
              </div>
            ) : null}
          </dl>

          {anime.genres.length > 0 ? (
            <ul className="anime-card__genres" aria-label="Жанры">
              {anime.genres.map((genre) => (
                <li className="anime-card__genre" key={genre}>{genre}</li>
              ))}
            </ul>
          ) : null}
        </div>
      </Link>
    </article>
  );
}

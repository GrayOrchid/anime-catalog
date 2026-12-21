import type { AnimeCardDetailsProps } from "../types";

export function AnimeCardDetails({ episodes, studio }: AnimeCardDetailsProps) {
  if (episodes === null && !studio) return null;

  return (
    <dl className="anime-card__details">
      {episodes !== null ? (
        <div className="anime-card__detail">
          <dt>Эпизоды</dt>
          <dd>{episodes} эп.</dd>
        </div>
      ) : null}
      {studio ? (
        <div className="anime-card__detail">
          <dt>Студия</dt>
          <dd>{studio}</dd>
        </div>
      ) : null}
    </dl>
  );
}

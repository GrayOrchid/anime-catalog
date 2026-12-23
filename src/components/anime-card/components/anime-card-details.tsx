import type { AnimeCardDetailsProps } from "../types";

export function AnimeCardDetails({ episodes, studio }: AnimeCardDetailsProps) {
  if (episodes === null && !studio) return null;

  return (
    <dl className="anime-card__details">
      {episodes !== null ? (
        <div className="anime-card__detail">
          <dt>Episodes</dt>
          <dd>{episodes} eps.</dd>
        </div>
      ) : null}
      {studio ? (
        <div className="anime-card__detail">
          <dt>Studio</dt>
          <dd>{studio}</dd>
        </div>
      ) : null}
    </dl>
  );
}

import Image from "next/image";
import type { AnimeCardImageProps } from "../types";

export function AnimeCardImage({ imageUrl, title }: AnimeCardImageProps) {
  const source = imageUrl.trim();

  if (!source) {
    return <span className="anime-card__cover-fallback">Обложка недоступна</span>;
  }

  return (
    <Image
      className="anime-card__image"
      src={source}
      alt={`Обложка аниме «${title}»`}
      fill
      sizes="(max-width: 40rem) 50vw, (max-width: 70rem) 25vw, 18rem"
      unoptimized
    />
  );
}

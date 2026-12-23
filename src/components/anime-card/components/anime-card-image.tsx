"use client";

import Image from "next/image";
import { useState } from "react";
import type { AnimeCardImageProps } from "../types";

export function AnimeCardImage({ imageUrl, title }: AnimeCardImageProps) {
  const [unavailable, setUnavailable] = useState(false);
  const source = imageUrl.trim();

  if (!source || unavailable) {
    return <span className="anime-card__cover-fallback">Обложка недоступна</span>;
  }

  return (
    <Image
      className="anime-card__image"
      src={source}
      alt={`Обложка аниме «${title}»`}
      width={320}
      height={480}
      sizes="(max-width: 40rem) 50vw, (max-width: 70rem) 25vw, 18rem"
      unoptimized
      onError={() => setUnavailable(true)}
    />
  );
}

import type { Anime } from "@/lib/anime/model";

export type AnimeCardProps = {
  anime: Anime;
  format?: string | null;
};

export type AnimeCardImageProps = {
  imageUrl: Anime["imageUrl"];
  title: Anime["title"];
};

export type AnimeCardDetailsProps = {
  episodes: Anime["episodes"];
  studio: Anime["studio"];
};

export type AnimeCardGenresProps = {
  genres: Anime["genres"];
};

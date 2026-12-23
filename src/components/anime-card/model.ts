import type { Anime } from "@/lib/anime/model";

export type AnimeCardProps = {
  anime: Anime;
  format?: string | null;
};

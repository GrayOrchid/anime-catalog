import { z } from "zod";

const statusValues = [
  "FINISHED",
  "RELEASING",
  "NOT_YET_RELEASED",
  "CANCELLED",
  "HIATUS",
  "UNKNOWN",
] as const;

export const animeStatusSchema = z.preprocess(
  (value: unknown) => value ?? "UNKNOWN",
  z.enum(statusValues).catch("UNKNOWN"),
);

export const animeCardResponseSchema = z.object({
  id: z.number(),
  title: z.object({ romaji: z.string().nullish(), english: z.string().nullish() }).nullish(),
  coverImage: z.object({ large: z.string().nullish() }).nullish(),
  episodes: z.number().nullish(),
  status: animeStatusSchema,
  studios: z.object({ nodes: z.array(z.object({ name: z.string().nullish() }).nullish()).nullish() }).nullish(),
  genres: z.array(z.string().nullish()).nullish(),
});

export const animeDetailsResponseSchema = animeCardResponseSchema.extend({
  description: z.string().nullish(),
  bannerImage: z.string().nullish(),
  trailer: z.object({
    id: z.string().nullish(),
    site: z.string().nullish(),
    thumbnail: z.string().nullish(),
  }).nullish(),
});

export type AnimeStatus = z.infer<typeof animeStatusSchema>;
export type Anime = {
  id: number;
  title: string;
  imageUrl: string;
  episodes: number | null;
  status: AnimeStatus;
  studio: string | null;
  genres: string[];
};

export type AnimeTrailer = {
  id: string | null;
  site: string | null;
  thumbnail: string | null;
};

export type AnimeDetails = Anime & {
  description: string | null;
  bannerImage: string | null;
  trailer: AnimeTrailer | null;
};

export function mapAnimeCard(input: unknown): Anime {
  const card = animeCardResponseSchema.parse(input);
  return {
    id: card.id,
    title: card.title?.romaji || card.title?.english || "Без названия",
    imageUrl: card.coverImage?.large || "",
    episodes: card.episodes ?? null,
    status: card.status,
    studio: card.studios?.nodes?.find((studio) => Boolean(studio?.name?.trim()))?.name?.trim() ?? null,
    genres: (card.genres ?? []).filter((genre): genre is string => Boolean(genre?.trim())),
  };
}

export function mapAnimeDetails(input: unknown): AnimeDetails {
  const details = animeDetailsResponseSchema.parse(input);
  return {
    ...mapAnimeCard(details),
    description: details.description ?? null,
    bannerImage: details.bannerImage ?? null,
    trailer: details.trailer
      ? {
          id: details.trailer.id ?? null,
          site: details.trailer.site ?? null,
          thumbnail: details.trailer.thumbnail ?? null,
        }
      : null,
  };
}

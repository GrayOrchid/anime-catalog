import { z } from "zod";

const animeStatusSchema = z.preprocess(
  (value: unknown) => value ?? "UNKNOWN",
  z
    .enum([
      "FINISHED",
      "RELEASING",
      "NOT_YET_RELEASED",
      "CANCELLED",
      "HIATUS",
      "UNKNOWN",
    ])
    .catch("UNKNOWN"),
);

const animeFormatSchema = z
  .enum(["TV", "TV_SHORT", "MOVIE", "SPECIAL", "OVA", "ONA", "MUSIC", "MANGA", "NOVEL", "ONE_SHOT"])
  .nullish();

const animeCardDtoSchema = z.object({
  id: z.number().int().positive(),
  title: z
    .object({
      romaji: z.string().nullish(),
      english: z.string().nullish(),
    })
    .nullish(),
  coverImage: z
    .object({
      large: z.string().nullish(),
    })
    .nullish(),
  format: animeFormatSchema,
  episodes: z.number().int().nonnegative().nullish(),
  status: animeStatusSchema,
  studios: z
    .object({
      nodes: z
        .array(z.object({ name: z.string().nullish() }).nullable())
        .nullish(),
    })
    .nullish(),
  genres: z.array(z.string().nullish()).nullish(),
});

const animeDetailsDtoSchema = animeCardDtoSchema.extend({
  description: z.string().nullish(),
  bannerImage: z.string().nullish(),
  trailer: z
    .object({
      id: z.string().nullish(),
      site: z.string().nullish(),
      thumbnail: z.string().nullish(),
    })
    .nullish(),
});

function transformAnimeCard(dto: z.output<typeof animeCardDtoSchema>) {
  return {
    id: dto.id,
    title: dto.title?.romaji || dto.title?.english || "Без названия",
    imageUrl: dto.coverImage?.large || "",
    format: dto.format ?? null,
    episodes: dto.episodes ?? null,
    status: dto.status,
    studio:
      dto.studios?.nodes
        ?.find((studio) => Boolean(studio?.name?.trim()))
        ?.name?.trim() ?? null,
    genres: (dto.genres ?? []).filter(
      (genre): genre is string => Boolean(genre?.trim()),
    ),
  };
}

export const animeCardSchema = animeCardDtoSchema.transform(transformAnimeCard);
export const animeDetailsSchema = animeDetailsDtoSchema.transform((dto) => ({
  ...transformAnimeCard(dto),
  description: dto.description ?? null,
  bannerImage: dto.bannerImage ?? null,
  trailer: dto.trailer
    ? {
        id: dto.trailer.id ?? null,
        site: dto.trailer.site ?? null,
        thumbnail: dto.trailer.thumbnail ?? null,
      }
    : null,
}));

export type AnimeStatus = z.output<typeof animeStatusSchema>;
export type AnimeFormat = Exclude<z.output<typeof animeFormatSchema>, null | undefined>;
export type Anime = z.output<typeof animeCardSchema>;
export type AnimeDetails = z.output<typeof animeDetailsSchema>;

export const parseAnimeCard = (input: unknown): Anime => animeCardSchema.parse(input);
export const parseAnimeDetails = (input: unknown): AnimeDetails =>
  animeDetailsSchema.parse(input);

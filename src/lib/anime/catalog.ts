import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse, print } from "graphql";
import { z } from "zod";
import { parseAnimeCard, type Anime } from "./model";

const catalogResponseSchema = z.object({
  data: z.object({
    Page: z.object({ media: z.array(z.unknown()) }),
  }).optional(),
  errors: z.array(z.object({ message: z.string() })).optional(),
});

export async function getCatalog(): Promise<Anime[]> {
  const operationsDirectory = join(process.cwd(), "src/graphql/operations");
  const [catalogOperation, animeCardFragment] = await Promise.all([
    readFile(join(operationsDirectory, "catalog.graphql"), "utf8"),
    readFile(join(operationsDirectory, "anime-card.graphql"), "utf8"),
  ]);
  const query = print(parse(`${animeCardFragment}\n${catalogOperation}`));

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({ query, variables: { page: 1, perPage: 20 } }),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`AniList вернул HTTP ${response.status}`);
  }

  const result = catalogResponseSchema.parse(await response.json());
  if (result.errors?.length) {
    throw new Error(`AniList: ${result.errors.map((error) => error.message).join("; ")}`);
  }

  const media = result.data?.Page.media;
  if (!media) {
    throw new Error("AniList не вернул список аниме");
  }

  return media.map(parseAnimeCard);
}

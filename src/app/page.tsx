"use client";

import { useEffect, useState } from "react";
import { AnimeCard } from "@/components/anime-card/anime-card";
import { SidebarDynamic } from "@/components/sidebar/sidebar-dynamic";
import { SidebarPlaceholder } from "@/components/sidebar-placeholder/sidebar-placeholder";
import { parseAnimeCard, type Anime } from "@/lib/anime/model";
import "./page.css";

const ANILIST_ENDPOINT = "https://graphql.anilist.co";
const CATALOG_QUERY = `query Catalog($page: Int!, $perPage: Int!) {
  Page(page: $page, perPage: $perPage) {
    pageInfo {
      hasNextPage
      currentPage
    }
    media(type: ANIME, sort: SCORE_DESC) {
      id
      title {
        romaji
        english
      }
      coverImage {
        large
      }
      episodes
      status
      studios {
        nodes {
          name
        }
      }
      genres
    }
  }
}`;
const CATALOG_VARIABLES = { page: 1, perPage: 20 };

type CatalogResponse = {
  data?: {
    Page?: {
      pageInfo?: { hasNextPage: boolean; currentPage: number };
      media?: unknown[];
    };
  };
  errors?: Array<{ message?: string; [key: string]: unknown }>;
};

// Reuse the in-flight request because Next.js Strict Mode mounts effects twice in development.
let catalogRequest: Promise<Anime[]> | undefined;

function requestCatalog(): Promise<Anime[]> {
  if (catalogRequest) return catalogRequest;

  catalogRequest = (async () => {
    const requestId = `anilist-catalog-${Date.now()}`;
    const group = `[AniList diagnostic] ${requestId}`;
    const started = performance.now();

    console.groupCollapsed(group);
    console.info("Request initialized", {
      requestId,
      endpoint: ANILIST_ENDPOINT,
      method: "POST",
      startedAt: new Date().toISOString(),
    });
    console.debug("GraphQL document", CATALOG_QUERY);
    console.debug("Variables", CATALOG_VARIABLES);
    console.debug("Request headers", {
      accept: "application/json",
      "content-type": "application/json",
    });

    try {
      console.info("Sending request");
      const response = await fetch(ANILIST_ENDPOINT, {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          query: CATALOG_QUERY,
          variables: CATALOG_VARIABLES,
        }),
      });

      const headers = Object.fromEntries(response.headers.entries());
      console.info("HTTP response", {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        elapsedMs: Math.round(performance.now() - started),
        headers,
      });

      const rawBody = await response.text();
      console.debug("Raw response body", rawBody);

      let payload: CatalogResponse;
      try {
        payload = JSON.parse(rawBody) as CatalogResponse;
      } catch (error) {
        console.error("JSON parsing failed", error);
        throw new Error("AniList returned a response that is not valid JSON.");
      }
      console.debug("Parsed response object", payload);

      if (!response.ok) {
        throw new Error(`AniList HTTP error ${response.status} ${response.statusText}`);
      }
      if (payload.errors?.length) {
        console.error("GraphQL errors", payload.errors);
        throw new Error(payload.errors.map((item) => item.message ?? "Unknown GraphQL error").join("; "));
      }

      const media = payload.data?.Page?.media;
      if (!Array.isArray(media)) {
        throw new Error("AniList response does not contain Page.media.");
      }
      console.info("Raw anime records received", {
        count: media.length,
        pageInfo: payload.data?.Page?.pageInfo,
      });

      const normalized = media.map(parseAnimeCard);
      console.info("Zod parsing and mapping succeeded", { count: normalized.length });
      console.table(normalized.map(({ id, title, status }) => ({ id, title, status })));
      console.debug("All normalized anime records", normalized);
      return normalized;
    } catch (error) {
      console.error("Request failed", {
        name: error instanceof Error ? error.name : "UnknownError",
        message: error instanceof Error ? error.message : String(error),
        cause: error instanceof Error ? error.cause : undefined,
        elapsedMs: Math.round(performance.now() - started),
      });
      throw error;
    } finally {
      console.info("Request finished", {
        finishedAt: new Date().toISOString(),
        elapsedMs: Math.round(performance.now() - started),
      });
      console.groupEnd();
    }
  })();

  return catalogRequest;
}

export default function Home() {
  const [anime, setAnime] = useState<Anime[]>([]);
  const [requestState, setRequestState] = useState("Requesting AniList catalog…");

  useEffect(() => {
    let active = true;
    setRequestState("Requesting AniList catalog…");

    requestCatalog()
      .then((records) => {
        if (!active) return;
        setAnime(records);
        setRequestState(`Received ${records.length} anime from AniList. Full diagnostics are in the browser console.`);
      })
      .catch((error: unknown) => {
        if (!active) return;
        const message = error instanceof Error ? error.message : String(error);
        setRequestState(`AniList request failed: ${message}. See the browser console for details.`);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <SidebarPlaceholder />
      <SidebarDynamic />
      <main style={{ maxWidth: "88rem", margin: "0 auto", padding: "2rem clamp(1rem, 3vw, 2.5rem) 4rem" }}>
        <h1 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
          Anime Catalog
        </h1>
        <p style={{ margin: "0 0 1.5rem", color: "#687386" }} aria-live="polite">
          {requestState}
        </p>
        <section className="card-preview-grid" aria-label="Anime catalog">
          {anime.map((item) => (
            <AnimeCard key={item.id} anime={item} />
          ))}
        </section>
      </main>
    </>
  );
}

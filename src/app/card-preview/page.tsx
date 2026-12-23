import { AnimeCard } from "@/components/anime-card/anime-card";
import type { Anime } from "@/lib/anime/model";

type PreviewAnime = { anime: Anime; format: string };

// Temporary sample records for visual review. Remove this page when the live
// catalog is connected.
const mockAnimePreview: PreviewAnime[] = [
  { anime: { id: 5114, title: "Fullmetal Alchemist: Brotherhood", imageUrl: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", episodes: 64, status: "FINISHED", studio: "Bones", genres: ["Adventure", "Drama", "Fantasy"] }, format: "TV" },
  { anime: { id: 52991, title: "Frieren: Beyond Journey’s End", imageUrl: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", episodes: 28, status: "FINISHED", studio: "Madhouse", genres: ["Adventure", "Drama", "Fantasy"] }, format: "TV" },
  { anime: { id: 269, title: "Bleach", imageUrl: "https://cdn.myanimelist.net/images/anime/3/40451.jpg", episodes: 366, status: "FINISHED", studio: "Pierrot", genres: ["Adventure", "Action", "Supernatural"] }, format: "TV" },
  { anime: { id: 16498, title: "Attack on Titan", imageUrl: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", episodes: 25, status: "FINISHED", studio: "Wit Studio", genres: ["Action", "Drama", "Fantasy"] }, format: "TV" },
  { anime: { id: 21, title: "One Piece", imageUrl: "https://cdn.myanimelist.net/images/anime/6/73245.jpg", episodes: null, status: "RELEASING", studio: "Toei Animation", genres: ["Adventure", "Comedy", "Action"] }, format: "TV" },
  { anime: { id: 9253, title: "Steins;Gate", imageUrl: "https://cdn.myanimelist.net/images/anime/5/73199.jpg", episodes: 24, status: "FINISHED", studio: "White Fox", genres: ["Drama", "Sci-Fi", "Thriller"] }, format: "TV" },
  { anime: { id: 32182, title: "Mob Psycho 100", imageUrl: "https://cdn.myanimelist.net/images/anime/8/80356.jpg", episodes: 12, status: "FINISHED", studio: "Bones", genres: ["Action", "Comedy", "Supernatural"] }, format: "TV" },
  { anime: { id: 33352, title: "Violet Evergarden", imageUrl: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg", episodes: 13, status: "FINISHED", studio: "Kyoto Animation", genres: ["Drama", "Fantasy"] }, format: "TV" },
  { anime: { id: 1, title: "Cowboy Bebop", imageUrl: "https://cdn.myanimelist.net/images/anime/4/19644.jpg", episodes: 26, status: "FINISHED", studio: "Sunrise", genres: ["Action", "Sci-Fi"] }, format: "TV" },
  { anime: { id: 1535, title: "Death Note", imageUrl: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", episodes: 37, status: "FINISHED", studio: "Madhouse", genres: ["Thriller", "Supernatural"] }, format: "TV" },
  { anime: { id: 38000, title: "Demon Slayer: Kimetsu no Yaiba", imageUrl: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", episodes: 26, status: "FINISHED", studio: "ufotable", genres: ["Action", "Historical", "Supernatural"] }, format: "TV" },
  { anime: { id: 11061, title: "Hunter x Hunter", imageUrl: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg", episodes: 148, status: "FINISHED", studio: "Madhouse", genres: ["Adventure", "Action", "Fantasy"] }, format: "TV" },
  { anime: { id: 32281, title: "Your Name", imageUrl: "https://cdn.myanimelist.net/images/anime/5/87048.jpg", episodes: 1, status: "FINISHED", studio: "CoMix Wave Films", genres: ["Drama", "Romance", "Supernatural"] }, format: "Movie" },
  { anime: { id: 37521, title: "Vinland Saga", imageUrl: "https://cdn.myanimelist.net/images/anime/1500/103005.jpg", episodes: 24, status: "FINISHED", studio: "Wit Studio", genres: ["Action", "Adventure", "Drama"] }, format: "TV" },
  { anime: { id: 50602, title: "SPY x FAMILY", imageUrl: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg", episodes: 25, status: "FINISHED", studio: "Wit Studio", genres: ["Action", "Comedy"] }, format: "TV" },
  { anime: { id: 40748, title: "Jujutsu Kaisen", imageUrl: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg", episodes: 24, status: "FINISHED", studio: "MAPPA", genres: ["Action", "Supernatural"] }, format: "TV" },
  { anime: { id: 44511, title: "Chainsaw Man", imageUrl: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg", episodes: 12, status: "FINISHED", studio: "MAPPA", genres: ["Action", "Supernatural"] }, format: "TV" },
  { anime: { id: 20, title: "Naruto", imageUrl: "https://cdn.myanimelist.net/images/anime/13/17405.jpg", episodes: 220, status: "FINISHED", studio: "Pierrot", genres: ["Action", "Adventure"] }, format: "TV" },
  { anime: { id: 37779, title: "The Promised Neverland", imageUrl: "https://cdn.myanimelist.net/images/anime/1830/118780.jpg", episodes: 12, status: "FINISHED", studio: "CloverWorks", genres: ["Thriller", "Fantasy"] }, format: "TV" },
  { anime: { id: 52034, title: "Oshi no Ko", imageUrl: "https://cdn.myanimelist.net/images/anime/1812/134736.jpg", episodes: 11, status: "FINISHED", studio: "Doga Kobo", genres: ["Drama", "Supernatural"] }, format: "TV" },
];

export default function AnimeCardPreviewPage() {
  return (
    <main style={{ maxWidth: "88rem", margin: "0 auto", padding: "2rem clamp(1rem, 3vw, 2.5rem) 4rem" }}>
      <h1 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
        Anime card preview
      </h1>
      <p style={{ margin: "0 0 1.5rem", color: "#687386" }}>
        20 sample cards · posters served from MyAnimeList CDN
      </p>
      <section
        aria-label="Sample anime cards"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))", gap: "1.25rem" }}
      >
        {mockAnimePreview.map((item) => (
          <AnimeCard key={item.anime.id} anime={item.anime} format={item.format} />
        ))}
      </section>
    </main>
  );
}

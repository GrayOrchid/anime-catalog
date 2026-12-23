import { SidebarDynamic } from "@/components/sidebar/sidebar-dynamic";
import { SidebarPlaceholder } from "@/components/sidebar-placeholder/sidebar-placeholder";
import { AnimeCard } from "@/components/anime-card/anime-card";
import { mockAnimeCards } from "@/mocks/anime-cards";
import "./page.css";

export default function Home() {
  return (
    <>
      <SidebarPlaceholder />
      <SidebarDynamic />
      <main className="theme-preview">
        <section className="anime-preview" aria-labelledby="anime-preview-title">
          <h1 className="anime-preview__title" id="anime-preview-title">Примеры карточек аниме</h1>
          <div className="anime-grid">
            {mockAnimeCards.map((anime) => <AnimeCard anime={anime} key={anime.id} />)}
          </div>
        </section>
      </main>
    </>
  );
}

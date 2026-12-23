import { SidebarDynamic } from "@/components/sidebar/sidebar-dynamic";
import { SidebarPlaceholder } from "@/components/sidebar-placeholder/sidebar-placeholder";
import { AnimeCard } from "@/components/anime-card/anime-card";
import { getCatalog } from "@/lib/anime/catalog";
import "./page.css";

export const dynamic = "force-dynamic";

export default async function Home() {
  let anime = null;
  let errorMessage: string | null = null;

  try {
    anime = await getCatalog();
  } catch (error) {
    errorMessage = error instanceof Error ? error.message : "Не удалось загрузить каталог AniList";
  }

  return (
    <>
      <SidebarPlaceholder />
      <SidebarDynamic />
      <main className="theme-preview">
        <section className="anime-preview" aria-labelledby="anime-preview-title">
          <h1 className="anime-preview__title" id="anime-preview-title">Каталог аниме</h1>
          {errorMessage ? (
            <p className="anime-preview__error" role="alert">
              Не удалось загрузить данные AniList: {errorMessage}
            </p>
          ) : (
            <div className="anime-grid">
              {anime?.map((item) => <AnimeCard anime={item} key={item.id} />)}
            </div>
          )}
        </section>
      </main>
    </>
  );
}

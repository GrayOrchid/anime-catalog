import { AnimeCard } from "@/components/anime-card/anime-card";
import type { Anime } from "@/lib/anime/model";

type PreviewAnime = { anime: Anime; format: string };

// Временные демонстрационные записи для проверки карточек. Удалите эту страницу,
// когда подключите каталог к реальному источнику данных.
const mockAnimePreview: PreviewAnime[] = [
  { anime: { id: 5114, title: "Стальной алхимик: Братство", imageUrl: "https://cdn.myanimelist.net/images/anime/1223/96541.jpg", episodes: 64, status: "FINISHED", studio: "Bones", genres: ["Приключения", "Драма", "Фэнтези"] }, format: "TV" },
  { anime: { id: 52991, title: "Провожающая в последний путь Фрирен", imageUrl: "https://cdn.myanimelist.net/images/anime/1015/138006.jpg", episodes: 28, status: "FINISHED", studio: "Madhouse", genres: ["Приключения", "Драма", "Фэнтези"] }, format: "TV" },
  { anime: { id: 269, title: "Блич", imageUrl: "https://cdn.myanimelist.net/images/anime/3/40451.jpg", episodes: 366, status: "FINISHED", studio: "Pierrot", genres: ["Приключения", "Экшен", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 16498, title: "Атака титанов", imageUrl: "https://cdn.myanimelist.net/images/anime/10/47347.jpg", episodes: 25, status: "FINISHED", studio: "Wit Studio", genres: ["Экшен", "Драма", "Фэнтези"] }, format: "TV" },
  { anime: { id: 21, title: "Ван-Пис", imageUrl: "https://cdn.myanimelist.net/images/anime/6/73245.jpg", episodes: null, status: "RELEASING", studio: "Toei Animation", genres: ["Приключения", "Комедия", "Экшен"] }, format: "TV" },
  { anime: { id: 9253, title: "Врата Штейна", imageUrl: "https://cdn.myanimelist.net/images/anime/5/73199.jpg", episodes: 24, status: "FINISHED", studio: "White Fox", genres: ["Драма", "Фантастика", "Триллер"] }, format: "TV" },
  { anime: { id: 32182, title: "Моб Психо 100", imageUrl: "https://cdn.myanimelist.net/images/anime/8/80356.jpg", episodes: 12, status: "FINISHED", studio: "Bones", genres: ["Экшен", "Комедия", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 33352, title: "Вайолет Эвергарден", imageUrl: "https://cdn.myanimelist.net/images/anime/1795/95088.jpg", episodes: 13, status: "FINISHED", studio: "Kyoto Animation", genres: ["Драма", "Фэнтези"] }, format: "TV" },
  { anime: { id: 1, title: "Ковбой Бибоп", imageUrl: "https://cdn.myanimelist.net/images/anime/4/19644.jpg", episodes: 26, status: "FINISHED", studio: "Sunrise", genres: ["Экшен", "Фантастика"] }, format: "TV" },
  { anime: { id: 1535, title: "Тетрадь смерти", imageUrl: "https://cdn.myanimelist.net/images/anime/9/9453.jpg", episodes: 37, status: "FINISHED", studio: "Madhouse", genres: ["Триллер", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 38000, title: "Истребитель демонов", imageUrl: "https://cdn.myanimelist.net/images/anime/1286/99889.jpg", episodes: 26, status: "FINISHED", studio: "ufotable", genres: ["Экшен", "Историческое", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 11061, title: "Охотник × Охотник", imageUrl: "https://cdn.myanimelist.net/images/anime/1337/99013.jpg", episodes: 148, status: "FINISHED", studio: "Madhouse", genres: ["Приключения", "Экшен", "Фэнтези"] }, format: "TV" },
  { anime: { id: 32281, title: "Твоё имя", imageUrl: "https://cdn.myanimelist.net/images/anime/5/87048.jpg", episodes: 1, status: "FINISHED", studio: "CoMix Wave Films", genres: ["Драма", "Романтика", "Сверхъестественное"] }, format: "Фильм" },
  { anime: { id: 37521, title: "Сага о Винланде", imageUrl: "https://cdn.myanimelist.net/images/anime/1500/103005.jpg", episodes: 24, status: "FINISHED", studio: "Wit Studio", genres: ["Экшен", "Приключения", "Драма"] }, format: "TV" },
  { anime: { id: 50602, title: "Семья шпиона", imageUrl: "https://cdn.myanimelist.net/images/anime/1441/122795.jpg", episodes: 25, status: "FINISHED", studio: "Wit Studio", genres: ["Экшен", "Комедия"] }, format: "TV" },
  { anime: { id: 40748, title: "Магическая битва", imageUrl: "https://cdn.myanimelist.net/images/anime/1171/109222.jpg", episodes: 24, status: "FINISHED", studio: "MAPPA", genres: ["Экшен", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 44511, title: "Человек-бензопила", imageUrl: "https://cdn.myanimelist.net/images/anime/1806/126216.jpg", episodes: 12, status: "FINISHED", studio: "MAPPA", genres: ["Экшен", "Сверхъестественное"] }, format: "TV" },
  { anime: { id: 20, title: "Наруто", imageUrl: "https://cdn.myanimelist.net/images/anime/13/17405.jpg", episodes: 220, status: "FINISHED", studio: "Pierrot", genres: ["Экшен", "Приключения"] }, format: "TV" },
  { anime: { id: 37779, title: "Обещанный Неверленд", imageUrl: "https://cdn.myanimelist.net/images/anime/1830/118780.jpg", episodes: 12, status: "FINISHED", studio: "CloverWorks", genres: ["Триллер", "Фэнтези"] }, format: "TV" },
  { anime: { id: 52034, title: "Дитя идола", imageUrl: "https://cdn.myanimelist.net/images/anime/1812/134736.jpg", episodes: 11, status: "FINISHED", studio: "Doga Kobo", genres: ["Драма", "Сверхъестественное"] }, format: "TV" },
];

export default function AnimeCardPreviewPage() {
  return (
    <main style={{ maxWidth: "88rem", margin: "0 auto", padding: "2rem clamp(1rem, 3vw, 2.5rem) 4rem" }}>
      <h1 style={{ margin: "0 0 0.5rem", fontSize: "clamp(1.7rem, 3vw, 2.4rem)" }}>
        Предпросмотр карточек аниме
      </h1>
      <p style={{ margin: "0 0 1.5rem", color: "#687386" }}>
        20 демонстрационных карточек · обложки загружаются с MyAnimeList CDN
      </p>
      <section
        aria-label="Демонстрационные карточки аниме"
        style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 17rem), 1fr))", gap: "1.25rem" }}
      >
        {mockAnimePreview.map((item) => (
          <AnimeCard key={item.anime.id} anime={item.anime} format={item.format} />
        ))}
      </section>
    </main>
  );
}

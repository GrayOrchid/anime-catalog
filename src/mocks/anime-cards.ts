import type { Anime } from "@/lib/anime/model";

// Static visual fixtures only; this file is separate from AniList parsing and data access.
function makeMockCover(title: string, index: number): string {
  const palettes = [
    ["#17324d", "#e89b75"], ["#3b2f63", "#e9c46a"], ["#174d47", "#f4a261"],
    ["#56354b", "#f28482"], ["#284b63", "#84a59d"], ["#3d405b", "#f2cc8f"],
  ];
  const [background, accent] = palettes[index % palettes.length];
  const safeTitle = title.replace(/[&<>]/g, " ").slice(0, 30);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="480" viewBox="0 0 320 480"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs><rect width="320" height="480" fill="url(#g)"/><circle cx="250" cy="125" r="72" fill="${accent}" opacity=".55"/><path d="M0 360 125 205l80 95 55-65 60 80v165H0Z" fill="${background}" opacity=".72"/><text x="24" y="420" fill="white" font-family="Arial,sans-serif" font-size="20">${safeTitle}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const mockAnimeCards: Anime[] = [
  { id: 101, title: "Стальной алхимик: Братство", imageUrl: makeMockCover("Стальной алхимик", 0), episodes: 64, status: "FINISHED", studio: "Bones", genres: ["Приключения", "Фэнтези", "Драма"] },
  { id: 102, title: "Провожающая в последний путь Фрирен", imageUrl: makeMockCover("Фрирен", 1), episodes: 28, status: "FINISHED", studio: "Madhouse", genres: ["Приключения", "Фэнтези", "Драма"] },
  { id: 103, title: "Очень длинное название аниме для проверки поведения заголовка карточки на узком экране", imageUrl: makeMockCover("Длинное название", 2), episodes: 12, status: "FINISHED", studio: "Studio Example", genres: ["Комедия", "Повседневность"] },
  { id: 104, title: "Атака титанов", imageUrl: makeMockCover("Атака титанов", 3), episodes: 25, status: "FINISHED", studio: "MAPPA", genres: ["Экшен", "Драма", "Фэнтези"] },
  { id: 105, title: "Ван-Пис", imageUrl: makeMockCover("Ван-Пис", 4), episodes: null, status: "RELEASING", studio: "Toei Animation", genres: ["Приключения", "Экшен", "Фэнтези"] },
  { id: 106, title: "Врата Штейна", imageUrl: makeMockCover("Врата Штейна", 5), episodes: 24, status: "FINISHED", studio: "White Fox", genres: ["Фантастика", "Триллер"] },
  { id: 107, title: "Моб Психо 100", imageUrl: "", episodes: 12, status: "FINISHED", studio: "Bones", genres: ["Экшен", "Комедия"] },
  { id: 108, title: "Вайолет Эвергарден", imageUrl: makeMockCover("Вайолет Эвергарден", 0), episodes: 13, status: "FINISHED", studio: "Kyoto Animation", genres: ["Драма", "Фэнтези", "Повседневность"] },
  { id: 109, title: "Ковбой Бибоп", imageUrl: makeMockCover("Ковбой Бибоп", 1), episodes: 26, status: "FINISHED", studio: null, genres: ["Фантастика", "Приключения"] },
  { id: 110, title: "Плутон", imageUrl: makeMockCover("Плутон", 2), episodes: 8, status: "FINISHED", studio: "Studio M2", genres: ["Детектив", "Фантастика", "Драма", "Триллер"] },
  { id: 111, title: "Клинок, рассекающий демонов", imageUrl: makeMockCover("Клинок демонов", 3), episodes: 26, status: "FINISHED", studio: "ufotable", genres: ["Экшен", "Фэнтези"] },
  { id: 112, title: "Поднятие уровня в одиночку", imageUrl: makeMockCover("Поднятие уровня", 4), episodes: null, status: "RELEASING", studio: null, genres: ["Экшен", "Фэнтези", "Приключения"] },
  { id: 113, title: "Легенда о героях Галактики", imageUrl: makeMockCover("Герои Галактики", 5), episodes: 110, status: "FINISHED", studio: "Artland", genres: ["Фантастика", "Драма"] },
  { id: 114, title: "Провидение", imageUrl: makeMockCover("Провидение", 0), episodes: 11, status: "HIATUS", studio: "Studio Example", genres: ["Триллер"] },
  { id: 115, title: "Тетрадь смерти", imageUrl: makeMockCover("Тетрадь смерти", 1), episodes: 37, status: "FINISHED", studio: "Madhouse", genres: ["Детектив", "Триллер", "Сверхъестественное"] },
  { id: 116, title: "Сага о Винланде", imageUrl: "", episodes: 24, status: "FINISHED", studio: "MAPPA", genres: ["Приключения", "Драма"] },
  { id: 117, title: "Твоё имя", imageUrl: makeMockCover("Твоё имя", 2), episodes: null, status: "FINISHED", studio: "CoMix Wave Films", genres: ["Романтика", "Драма", "Фэнтези"] },
  { id: 118, title: "Синяя тюрьма", imageUrl: makeMockCover("Синяя тюрьма", 3), episodes: 24, status: "FINISHED", studio: "8bit", genres: ["Спорт", "Драма"] },
  { id: 119, title: "Провожающая в последний путь Фрирен: продолжение", imageUrl: makeMockCover("Фрирен: продолжение", 4), episodes: null, status: "NOT_YET_RELEASED", studio: null, genres: [] },
  { id: 120, title: "Летнее время", imageUrl: makeMockCover("Летнее время", 5), episodes: 25, status: "FINISHED", studio: "OLM", genres: ["Триллер", "Фантастика", "Детектив"] },
];

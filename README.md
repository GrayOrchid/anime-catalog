# Anime Catalog

Базовое приложение на Next.js App Router, TypeScript и ESLint.

## Локальный запуск

Требуется Node.js 20.9 или новее.

```bash
npm install
npm run dev
```

Откройте http://localhost:3000. Для проверки production-сборки выполните `npm run lint` и `npm run build`.

## Технологии

Apollo Client выбран как распространённый GraphQL-клиент с удобной поддержкой кэша и React-интеграцией. Zod добавлен для будущей проверки данных.

Переменные окружения пока не требуются. Шаблон находится в `.env.example`; секреты в репозиторий не добавляйте.

## GraphQL foundation

Запустите `npm install`, затем `npm run codegen` для генерации типов операций и типизированных документов. Запросы и фрагмент находятся в `src/graphql/operations/`; Codegen читает их из `src/graphql/**/*.graphql` и использует схему AniList по адресу `https://graphql.anilist.co`.

Zod-схемы ответа и преобразование в модель приложения находятся в `src/lib/anime/model.ts`. Поток данных: GraphQL response → типы и документы Codegen → Zod validation/transform → будущий UI. Apollo Client выбран за React-интеграцию и встроенный кэш; подключение операций к UI пока не выполняется.

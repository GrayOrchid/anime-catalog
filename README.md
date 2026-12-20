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

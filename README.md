# RestLab

Конструктор сайтов для ресторанов, кафе, баров, кофеен, пиццерий и пекарен.

Полная спецификация: [docs/restlab-mvp-spec.md](./docs/restlab-mvp-spec.md).

## Стек

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui primitives
- Prisma + PostgreSQL
- NextAuth v5 (Credentials)
- Zod для валидации
- bcryptjs для хэширования паролей

## Требования

- Node.js 20+
- PostgreSQL 14+ (локально или Neon)

## Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Настроить окружение
cp .env.example .env
# заполнить DATABASE_URL, AUTH_SECRET (openssl rand -base64 32)

# 3. Применить схему к БД
npm run db:push

# 4. Запустить dev-сервер
npm run dev
```

Приложение поднимется на `http://localhost:3000`.

Чтобы протестировать subdomain routing локально, добавьте в `/etc/hosts`:

```
127.0.0.1  restlab.local
127.0.0.1  app.restlab.local
127.0.0.1  cafe-bereza.restlab.local
```

Админка — `http://app.restlab.local:3000`, публичный сайт — `http://cafe-bereza.restlab.local:3000`.

## Скрипты

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Dev-сервер |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run db:push` | Синхронизировать schema.prisma с БД без миграции |
| `npm run db:migrate` | Создать и применить миграцию |
| `npm run db:studio` | Prisma Studio |

## Структура

```
app/              Next.js App Router routes
  (auth)/         Публичные auth-страницы
  (admin)/        Защищённая админка
  api/            Route handlers
components/ui/    shadcn primitives
features/         Domain features: auth, sites, editor, menu, media, public-site
lib/              prisma, auth, env, utils
prisma/           Schema и migrations
middleware.ts     Subdomain routing
```

## Дорожная карта

См. `docs/restlab-mvp-spec.md`, секция Sprint plan. Текущий спринт: 1 (scaffold + auth + dashboard).

# RestLab MVP Spec

RestLab — веб-сервис-конструктор сайтов для ресторанов, кафе, баров, кофеен, пиццерий, пекарен и других HoReCa-заведений.

Цель MVP: владелец заведения без навыков вёрстки за 15 минут регистрируется, выбирает тип заведения и шаблон, заполняет базовый контент, публикует сайт на `slug.ourdomain.com`.

## Принципы MVP

- Не free-form canvas как в Tilda/Wix, а фиксированные блоки и шаблоны.
- Admin, API и public renderer в одном Next.js приложении.
- JSONB для контента блоков, нормализованные таблицы для меню и броней.
- Публикация через wildcard subdomain и ISR/revalidation.
- Русский интерфейс и контент; мультиязычность вне MVP.

## Implementation status and remaining MVP backlog

### Уже сделано в PR #1

- Создан single app scaffold на Next.js 14 App Router, TypeScript, Tailwind CSS, Prisma, Zustand и dnd-kit.
- Добавлены базовые routes: landing, login, register, dashboard, onboarding wizard, editor, settings, public renderer `/s/[slug]`.
- Добавлена Prisma schema для MVP-моделей: User, Site, SiteContent, MenuCategory, MenuItem, Booking, MediaAsset и enums.
- Добавлен demo public site `Кафе Берёза` с Hero, About, Menu, Gallery placeholders и Hours/Map.
- Добавлен middleware для wildcard subdomain rewrite: `slug.ourdomain.com` -> `/s/[slug]`.
- Добавлены API skeletons для создания сайта, сохранения content block и public booking submit.
- Добавлены SEO foundations: metadata, JSON-LD, `robots.txt`, `sitemap.xml`.
- Локально пройдены `npm run prisma:generate`, `npm run lint`, `npm run typecheck`, `npm run build`.
- Browser smoke test прошёл для landing -> onboarding -> editor -> public page -> not-found.

### Что осталось до полноценного MVP

1. Auth и users:
   - Подключить NextAuth Credentials.
   - Реализовать регистрацию, login, logout, session guards.
   - Добавить password hashing через bcrypt/argon2.
2. Database persistence:
   - Подключить реальный PostgreSQL `DATABASE_URL`.
   - Добавить migrations и seed/demo data.
   - Перевести dashboard, wizard, editor, settings и bookings с static data на Prisma queries.
3. Dashboard и onboarding:
   - Создавать Site в БД из wizard.
   - Проверять уникальность slug.
   - Делать initial content blocks по выбранному template.
4. Visual editor:
   - Реализовать реальные формы для всех блоков: Hero, About, Menu, Gallery, Hours/Map, Contacts, Booking.
   - Сохранять изменения в `SiteContent`.
   - Добавить autosave/dirty-state на уровне server persistence.
   - Добавить validation и warnings перед publish.
5. Menu management:
   - CRUD категорий и блюд.
   - dnd-kit reorder категорий и позиций.
   - CSV import оставить optional, если не успеваем.
6. Media pipeline:
   - Signed uploads в R2/MinIO.
   - Resize и WebP conversion.
   - Media library и привязка media assets к блокам/блюдам.
7. Booking flow:
   - Public booking form с validation.
   - Сохранение Booking в БД.
   - Email notification владельцу.
   - Rate limit, spam protection и consent checkbox.
8. Publish и public rendering:
   - Реальный `draft`/`published` workflow.
   - `publishedAt`, `status`, preview для draft.
   - ISR `revalidatePath` после save/publish.
   - Production check wildcard DNS + Vercel host routing.
9. SEO и launch readiness:
   - SEO settings per site: title, description, OG image.
   - Dynamic sitemap только для published sites.
   - Canonical URLs под subdomain.
   - Lighthouse, responsive QA 320px-1920px.
10. Production operations:
    - Vercel project, managed Postgres, R2 bucket, email provider.
    - Sentry/logging/uptime checks.
    - Backups, privacy policy, terms, cookie/personal-data consent.
11. CI/testing:
    - GitHub Actions или другой CI для lint/typecheck/build.
    - Unit tests для validators/slug/template resolver.
    - Integration tests для API routes.
    - E2E happy path: register -> create site -> edit -> publish -> submit booking.

## Вне MVP

- Онлайн-оплата и доставка.
- Custom domains и SSL для них.
- Мультиязычность.
- Marketplace шаблонов.
- A/B tests и продвинутая аналитика.
- Mobile app.
- POS integrations: iiko, r_keeper.

---

# Этап 1. Discovery и план

## Уточняющие вопросы

Критичных блокеров нет. Для product/architecture decisions желательно подтвердить:

1. Реальный root domain уже есть или в MVP используем условный `ourdomain.com`?
2. Для карт приоритет — Yandex Maps embed для российского рынка?
3. Для брони достаточно email-уведомления владельцу без CRM/календаря?
4. Production media storage — Cloudflare R2, local dev — MinIO?

## User Journey

### 1. Регистрация

1. Пользователь открывает landing.
2. Нажимает «Создать сайт».
3. Регистрируется по email/password.
4. Попадает в dashboard.

Почему для MVP: email/password быстрее внедрить и дешевле поддерживать, чем SSO или сложные auth flows.

### 2. Создание сайта

1. Пользователь нажимает «Новый сайт».
2. Выбирает тип заведения: ресторан, кафе, бар, кофейня, пиццерия, пекарня.
3. Выбирает шаблон из 3–5 вариантов для типа.
4. Вводит название и желаемый slug.
5. Получает draft и кнопку «Открыть редактор».

Почему для MVP: wizard быстро приводит пользователя к рабочему draft без пустого экрана.

### 3. Заполнение контента

1. В редакторе пользователь видит preview сайта.
2. Выбирает блок: Hero, About, Menu, Gallery, Hours/Map, Contacts, Booking.
3. Редактирует поля в правой панели.
4. Загружает фото drag-n-drop.
5. Добавляет категории меню и блюда.
6. Перетаскивает категории/позиции для сортировки.

Почему для MVP: фиксированные блоки дают предсказуемое качество дизайна и упрощают implementation.

### 4. Предпросмотр и публикация

1. Пользователь переключает desktop/mobile preview.
2. Система показывает warnings: нет телефона, нет адреса, пустое меню, slug занят.
3. Пользователь нажимает «Опубликовать».
4. Сайт становится доступен на `slug.ourdomain.com`.
5. При последующих сохранениях public page revalidates.

Почему для MVP: subdomain publishing без custom domains резко снижает сложность DNS/SSL/support.

### 5. Получение заявок

1. Гость публичного сайта отправляет форму брони.
2. Booking сохраняется в БД.
3. Владельцу приходит email.
4. Bookings inbox в админке можно добавить как простой список.

Почему для MVP: email-first быстрее, чем полноценный booking/CRM workflow.

## Экраны админки

### Landing

```text
+------------------------------------------------+
| RestLab              Войти   Создать сайт      |
+------------------------------------------------+
| Сайт для ресторана за 15 минут                 |
| [Создать бесплатно]                            |
|                                                |
| [Ресторан] [Кофейня] [Бар]                     |
+------------------------------------------------+
| Как это работает: тип -> шаблон -> контент     |
+------------------------------------------------+
```

### Auth

```text
+------------------------------+
| Создать аккаунт              |
| Email                        |
| [__________________________] |
| Пароль                       |
| [__________________________] |
| [Зарегистрироваться]         |
| Уже есть аккаунт? Войти      |
+------------------------------+
```

### Dashboard

```text
+------------------------------------------------+
| RestLab                         user@email.com |
+------------------------------------------------+
| Мои сайты                         [+ Новый]    |
|                                                |
| +----------------+ +----------------+          |
| | Кафе Берёза    | | Бар Север      |          |
| | draft          | | published      |          |
| | /cafe-bereza   | | /bar-sever     |          |
| | [Редактор]     | | [Открыть]      |          |
| +----------------+ +----------------+          |
+------------------------------------------------+
```

### Onboarding wizard: type

```text
+------------------------------------------------+
| Шаг 1 из 4: Выберите тип заведения             |
|                                                |
| [Ресторан] [Кафе] [Бар]                        |
| [Кофейня] [Пиццерия] [Пекарня]                 |
|                                                |
|                         [Далее]                |
+------------------------------------------------+
```

### Onboarding wizard: template

```text
+------------------------------------------------+
| Шаг 2 из 4: Выберите шаблон                    |
|                                                |
| +----------+ +----------+ +----------+          |
| | Modern   | | Cozy     | | Loft     |          |
| | preview  | | preview  | | preview  |          |
| | [Выбрать]| | [Выбрать]| | [Выбрать]|          |
| +----------+ +----------+ +----------+          |
+------------------------------------------------+
```

### Onboarding wizard: name and slug

```text
+----------------------------------------------+
| Шаг 3 из 4: Название сайта                   |
| Название заведения                           |
| [Кафе Берёза________________]                |
| Поддомен                                     |
| [cafe-bereza______________].ourdomain.com    |
|                                              |
| [Назад]                         [Создать]    |
+----------------------------------------------+
```

### Visual editor

```text
+--------------------------------------------------------------------------------+
| RestLab | Кафе Берёза        [Desktop] [Mobile] [Preview] [Save] [Publish]     |
+-------------+--------------------------------------------------+---------------+
| Блоки       | Preview                                          | Свойства      |
|             |                                                  |               |
| Hero        | +----------------------------------------------+ | Hero          |
| About       | | HERO: Кафе Берёза                            | | Название     |
| Menu        | | Слоган / фото / CTA                          | | [__________] |
| Gallery     | +----------------------------------------------+ | Слоган        |
| Hours/Map   | | About                                        | | [__________] |
| Contacts    | | Menu                                         | | Фото [upload]|
| Booking     | | Gallery                                      | | CTA          |
|             | +----------------------------------------------+ | [__________] |
+-------------+--------------------------------------------------+---------------+
```

### Menu manager

```text
+--------------------------------------------------------------------------------+
| Меню                                                           [+ Категория]    |
+----------------------+---------------------------------------------------------+
| Категории            | Позиции: Завтраки                         [+ Блюдо]     |
| :: Завтраки          | :: Сырники        390 ₽       veg new      [edit]       |
| :: Основное          | :: Омлет          450 ₽       spicy        [edit]       |
| :: Десерты           |                                                         |
+----------------------+---------------------------------------------------------+
| [Импорт CSV] [Сохранить порядок]                                               |
+--------------------------------------------------------------------------------+
```

### Media upload

```text
+----------------------------------------------+
| Загрузка фото                                |
|                                              |
| +------------------------------------------+ |
| | Перетащите изображения сюда              | |
| | PNG/JPG -> WebP, resize автоматически    | |
| +------------------------------------------+ |
|                                              |
| [gallery_1.webp] [hero.webp] [dish.webp]     |
+----------------------------------------------+
```

### Site settings / SEO / publish

```text
+----------------------------------------------+
| Настройки сайта                              |
| Slug: [cafe-bereza________]                  |
| SEO title: [Кафе Берёза в Москве____]       |
| Description: [_______________________]       |
| OG image: [upload]                           |
| Status: draft                                |
|                                              |
| [Сохранить] [Опубликовать]                   |
+----------------------------------------------+
```

### Bookings

```text
+------------------------------------------------+
| Заявки на бронь                                |
|                                                |
| Сегодня                                        |
| Иван +7999... 19:30  4 гостя   [Позвонить]    |
| Анна +7999... 20:00  2 гостя   [Позвонить]    |
+------------------------------------------------+
```

Bookings inbox можно отложить, если email notifications достаточно для первого релиза.

## Экраны публичного сайта

### Desktop public page

```text
+------------------------------------------------+
| HERO                                           |
| Кафе Берёза                                    |
| Авторская кухня рядом с домом                  |
| [Забронировать стол]                           |
+------------------------------------------------+
| О заведении                                    |
| [фото]  Текст о кафе                           |
+------------------------------------------------+
| Меню                                           |
| Завтраки | Основное | Десерты                  |
| Сырники        390 ₽                           |
| Омлет          450 ₽                           |
+------------------------------------------------+
| Галерея                                        |
| [img] [img] [img]                              |
+------------------------------------------------+
| Где мы                                         |
| Адрес, часы работы, map embed                  |
+------------------------------------------------+
| Контакты + соцсети                             |
+------------------------------------------------+
| Форма брони                                    |
+------------------------------------------------+
```

### Mobile public page

```text
+----------------------+
| Кафе Берёза          |
| Слоган               |
| [Забронировать]      |
+----------------------+
| О нас                |
| [фото]               |
| текст                |
+----------------------+
| Меню                 |
| [категория dropdown] |
| блюдо / цена         |
+----------------------+
| Адрес / часы         |
| [карта]              |
+----------------------+
| Бронь                |
| имя / телефон / дата |
+----------------------+
```

### Booking form state

```text
+--------------------------------+
| Забронировать стол             |
| Имя                            |
| [________________]             |
| Телефон                        |
| [________________]             |
| Дата / время / гости           |
| [____] [____] [__]             |
| [Отправить]                    |
+--------------------------------+
| Спасибо! Мы свяжемся с вами.   |
+--------------------------------+
```

---

# Этап 2. Архитектура

## Компонентная диаграмма

```text
Browser
  |
  | admin.ourdomain.com / app.ourdomain.com
  v
Next.js 14 App Router
  |
  +-- Admin UI
  |     +-- Auth pages
  |     +-- Dashboard
  |     +-- Onboarding wizard
  |     +-- Visual editor
  |     +-- Menu manager
  |     +-- Media library
  |     +-- Site settings / SEO / publish
  |
  +-- Public Site Renderer
  |     +-- Host middleware: slug.ourdomain.com
  |     +-- Template resolver
  |     +-- Block renderer
  |     +-- SEO / JSON-LD / sitemap / robots
  |
  +-- API Routes / Server Actions
        +-- Auth
        +-- Sites CRUD
        +-- Content save/publish
        +-- Menu CRUD + reorder
        +-- Booking submit
        +-- Media upload/signing
        +-- Revalidate published pages

PostgreSQL
  +-- users
  +-- sites
  +-- site_content
  +-- menu_categories
  +-- menu_items
  +-- bookings
  +-- media_assets

S3-compatible storage: Cloudflare R2 / MinIO
Email provider: Resend / Mailgun / SMTP
CDN / Edge: Vercel Edge Middleware + Cloudflare CDN
```

Почему для MVP: один Next.js app быстрее разрабатывать и деплоить, чем split admin/frontend/backend.

## Stack

| Layer | Choice | Почему для MVP |
| --- | --- | --- |
| Admin frontend | Next.js 14 App Router, TypeScript, Tailwind CSS, shadcn/ui | Быстрый full-stack workflow, готовые UI primitives |
| Editor state | Zustand | Меньше boilerplate, удобно для optimistic editing |
| Drag-n-drop | dnd-kit | Хорошо подходит для reorder блоков, категорий и блюд |
| Public sites | Next.js SSG/ISR | Быстрые SEO-friendly страницы |
| Backend | Next.js Route Handlers / Server Actions | Один deploy и shared types |
| ORM | Prisma | Быстрые миграции, typed queries |
| DB | PostgreSQL | JSONB + relations, production-ready |
| Media | Cloudflare R2 + CDN, MinIO locally | Дешёвое S3-compatible хранилище |
| Auth | NextAuth Credentials | Быстрый email/password без vendor lock-in |
| Deploy | Vercel + managed Postgres + R2 | Минимум DevOps |

## Prisma schema

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum SiteType {
  restaurant
  cafe
  bar
  coffee_shop
  pizzeria
  bakery
}

enum SiteStatus {
  draft
  published
}

enum BlockKey {
  hero
  about
  menu
  gallery
  hours_map
  contacts
  booking
  seo
}

enum MediaKind {
  image
  logo
  og_image
  menu_item_image
  gallery_image
  hero_background
}

enum BookingStatus {
  new
  contacted
  cancelled
  completed
}

model User {
  id           String   @id @default(cuid())
  email        String   @unique
  passwordHash String
  name         String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  sites Site[]

  @@map("users")
}

model Site {
  id          String     @id @default(cuid())
  userId      String
  slug        String     @unique
  type        SiteType
  templateId  String
  theme       Json       @default("{}")
  status      SiteStatus @default(draft)
  publishedAt DateTime?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt

  user           User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  contentBlocks  SiteContent[]
  menuCategories MenuCategory[]
  bookings       Booking[]
  mediaAssets    MediaAsset[]

  @@index([userId])
  @@index([slug])
  @@index([status])
  @@map("sites")
}

model SiteContent {
  id        String   @id @default(cuid())
  siteId    String
  blockKey  BlockKey
  data      Json
  sortOrder Int      @default(0)
  enabled   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  site Site @relation(fields: [siteId], references: [id], onDelete: Cascade)

  @@unique([siteId, blockKey])
  @@index([siteId, sortOrder])
  @@map("site_content")
}

model MenuCategory {
  id        String   @id @default(cuid())
  siteId    String
  title     String
  sortOrder Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  site  Site       @relation(fields: [siteId], references: [id], onDelete: Cascade)
  items MenuItem[]

  @@index([siteId, sortOrder])
  @@map("menu_categories")
}

model MenuItem {
  id          String   @id @default(cuid())
  categoryId  String
  title       String
  description String?
  price       Decimal  @db.Decimal(10, 2)
  imageUrl    String?
  tags        String[] @default([])
  sortOrder   Int      @default(0)
  isPublished Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  category MenuCategory @relation(fields: [categoryId], references: [id], onDelete: Cascade)

  @@index([categoryId, sortOrder])
  @@map("menu_items")
}

model Booking {
  id        String        @id @default(cuid())
  siteId    String
  name      String
  phone     String
  date      DateTime
  guests    Int
  note      String?
  status    BookingStatus @default(new)
  createdAt DateTime      @default(now())
  updatedAt DateTime      @updatedAt

  site Site @relation(fields: [siteId], references: [id], onDelete: Cascade)

  @@index([siteId, createdAt])
  @@map("bookings")
}

model MediaAsset {
  id        String    @id @default(cuid())
  siteId    String
  kind      MediaKind @default(image)
  url       String
  key       String
  width     Int
  height    Int
  sizeBytes Int
  mimeType  String
  alt       String?
  createdAt DateTime  @default(now())

  site Site @relation(fields: [siteId], references: [id], onDelete: Cascade)

  @@index([siteId, kind])
  @@map("media_assets")
}
```

Почему для MVP: `SiteContent.data Json` ускоряет изменение блоков, а меню вынесено в relations, потому что там нужен стабильный CRUD и sort order.

## API endpoints

### Auth

| Method | Path | Payload | Response |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | `{ email, password, name? }` | `{ user: { id, email } }` |
| POST | `/api/auth/login` | NextAuth Credentials payload | Session cookie |
| POST | `/api/auth/logout` | empty | cleared session |

### Sites

| Method | Path | Назначение |
| --- | --- | --- |
| GET | `/api/sites` | Список сайтов пользователя |
| POST | `/api/sites` | Создать draft из wizard |
| GET | `/api/sites/:siteId` | Получить сайт, blocks, menu, media |
| PATCH | `/api/sites/:siteId` | Обновить slug/template/theme/settings |
| POST | `/api/sites/:siteId/publish` | Опубликовать и revalidate public page |
| DELETE | `/api/sites/:siteId` | Удалить сайт |

### Content

| Method | Path | Назначение |
| --- | --- | --- |
| PUT | `/api/sites/:siteId/content/:blockKey` | Upsert block data |
| PATCH | `/api/sites/:siteId/content/reorder` | Сортировка блоков |

Example payload:

```json
{
  "enabled": true,
  "sortOrder": 0,
  "data": {
    "title": "Кафе Берёза",
    "subtitle": "Авторская кухня рядом с домом",
    "backgroundImageUrl": "https://cdn.ourdomain.com/hero.webp",
    "ctaText": "Забронировать стол",
    "ctaHref": "#booking"
  }
}
```

### Menu

| Method | Path | Назначение |
| --- | --- | --- |
| GET | `/api/sites/:siteId/menu` | Категории и блюда |
| POST | `/api/sites/:siteId/menu/categories` | Создать категорию |
| PATCH | `/api/sites/:siteId/menu/categories/:categoryId` | Обновить категорию |
| DELETE | `/api/sites/:siteId/menu/categories/:categoryId` | Удалить категорию |
| POST | `/api/sites/:siteId/menu/items` | Создать блюдо |
| PATCH | `/api/sites/:siteId/menu/items/:itemId` | Обновить блюдо |
| DELETE | `/api/sites/:siteId/menu/items/:itemId` | Удалить блюдо |
| PATCH | `/api/sites/:siteId/menu/reorder` | Сортировка категорий и блюд |
| POST | `/api/sites/:siteId/menu/import-csv` | CSV import, опционально |

### Media

| Method | Path | Назначение |
| --- | --- | --- |
| POST | `/api/sites/:siteId/media/upload-url` | Signed upload URL |
| POST | `/api/sites/:siteId/media/complete` | Resize/WebP + MediaAsset |
| GET | `/api/sites/:siteId/media` | Media library |
| DELETE | `/api/sites/:siteId/media/:assetId` | Удалить asset |

Для самого первого MVP можно начать с server-side upload route, а signed upload добавить после ограничения размера файлов.

### Public

| Method | Path | Назначение |
| --- | --- | --- |
| GET | `/api/public/sites/:slug` | Public site data, если нужен HTTP data endpoint |
| POST | `/api/public/sites/:slug/bookings` | Создать booking без auth |
| GET | `/sitemap.xml` | Sitemap для published sites |
| GET | `/robots.txt` | Robots для public/admin routes |

В production public page лучше читает данные через Prisma в server component без лишнего HTTP.

## Subdomain rendering

### DNS

```text
A/CNAME: ourdomain.com -> Vercel
CNAME: *.ourdomain.com -> cname.vercel-dns.com
```

### Routing

```text
Host: cafe-bereza.ourdomain.com
  -> middleware extracts slug = cafe-bereza
  -> rewrite to /s/cafe-bereza
  -> app/s/[slug]/page.tsx renders published site
```

### Middleware

```ts
import { NextRequest, NextResponse } from "next/server";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "ourdomain.com";
const ADMIN_HOSTS = new Set([`app.${ROOT_DOMAIN}`, `admin.${ROOT_DOMAIN}`]);

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const host = request.headers.get("host")?.split(":")[0] ?? "";

  if (!host || host === ROOT_DOMAIN || host === `www.${ROOT_DOMAIN}`) {
    return NextResponse.next();
  }

  if (ADMIN_HOSTS.has(host)) {
    return NextResponse.next();
  }

  if (host.endsWith(`.${ROOT_DOMAIN}`)) {
    const slug = host.replace(`.${ROOT_DOMAIN}`, "");

    if (!slug || slug.includes(".")) {
      return NextResponse.next();
    }

    url.pathname = `/s/${slug}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
```

### Public route

```tsx
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { renderTemplate } from "@/features/public-site/render-template";

type PublicSitePageProps = {
  params: { slug: string };
};

export const revalidate = 60;

export default async function PublicSitePage({ params }: PublicSitePageProps) {
  const site = await prisma.site.findUnique({
    where: { slug: params.slug },
    include: {
      contentBlocks: { orderBy: { sortOrder: "asc" } },
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });

  if (!site || site.status !== "published") {
    notFound();
  }

  return renderTemplate(site);
}
```

---

# Этап 3. UI/UX

## Шаблон 1: Restaurant — `Modern Bistro`

### Mood

Минимализм, дорогая простота, много воздуха, крупная типографика, акцент на блюда и интерьер.

### Sections

1. Hero с full-screen фото, названием, слоганом и CTA.
2. About: текст + одно крупное фото.
3. Signature menu: 3–6 популярных позиций.
4. Full menu по категориям.
5. Gallery masonry grid.
6. Hours + address + Yandex Maps embed.
7. Contacts + booking form.

### Color schemes

| Scheme | Colors | Почему |
| --- | --- | --- |
| Cream | `#F7F1E8`, `#2A211B`, `#9E6F45` | Универсально для ресторанов, тёплый premium |
| Mono | `#FFFFFF`, `#111111`, `#B99A63` | Минималистичный fine dining |
| Olive | `#F4F1E8`, `#243427`, `#C7A66A` | Подходит для bistro/healthy concepts |

### Typography

- Headings: `Playfair Display` или `Cormorant Garamond`.
- Body: `Inter` или `Manrope`.

Почему для MVP: одна expressive serif + neutral sans дают premium look без сложного design system.

## Шаблон 2: Bar — `Loft Neon`

### Mood

Индустриальный лофт, тёмный фон, контрастные CTA, акцент на атмосферу и вечерние события.

### Sections

1. Hero с тёмным overlay, neon accent, CTA «Забронировать».
2. About: короткий манифест бара.
3. Drinks menu: коктейли/пиво/закуски.
4. Events block: опциональный текстовый блок, можно выключить.
5. Gallery с крупными nightlife-фото.
6. Hours, address, map.
7. Contacts, socials, booking.

### Color schemes

| Scheme | Colors | Почему |
| --- | --- | --- |
| Neon Red | `#101010`, `#F5EFE7`, `#E5484D` | Барный high-contrast mood |
| Amber | `#17120F`, `#F9EAD7`, `#F59E0B` | Тёплый craft-bar look |
| Electric | `#0B1020`, `#E5E7EB`, `#7C3AED` | Клубный/коктейльный стиль |

### Typography

- Headings: `Oswald` или `Bebas Neue`.
- Body: `Inter` или `IBM Plex Sans`.

Почему для MVP: bold condensed heading создаёт характер без кастомного дизайна каждого бара.

## Шаблон 3: Coffee Shop — `Cozy Coffee`

### Mood

Уют, свет, натуральные материалы, дружелюбие, акцент на меню и локацию.

### Sections

1. Hero с фото кофе/интерьера и CTA.
2. About: история кофейни.
3. Coffee/menu highlights.
4. Full menu: кофе, завтраки, десерты.
5. Gallery grid.
6. Hours/address/map.
7. Contacts/socials/booking or simple contact CTA.

### Color schemes

| Scheme | Colors | Почему |
| --- | --- | --- |
| Latte | `#FBF6EF`, `#3B2F2A`, `#C08457` | Самый универсальный coffee look |
| Sage | `#F5F5EC`, `#2F3A2F`, `#A3B18A` | Specialty/eco mood |
| Peach | `#FFF7ED`, `#3D2C2E`, `#FB923C` | Friendly bakery/coffee mood |

### Typography

- Headings: `Fraunces` или `Literata`.
- Body: `Nunito Sans` или `Inter`.

Почему для MVP: мягкая serif + readable sans создают уют и хорошо работают на mobile.

## UX визуального редактора

### Layout

```text
+--------------------------------------------------------------------------------+
| Topbar: site name, save status, preview mode, save, publish                    |
+-------------+--------------------------------------------------+---------------+
| Left panel  | Center canvas                                    | Right panel   |
| Blocks      | Responsive preview                               | Properties    |
| Theme       | Clickable sections                                | Validation    |
| Pages/SEO   | Inline selection highlight                        | Uploads       |
+-------------+--------------------------------------------------+---------------+
```

### Левая панель

- Список блоков с drag handle.
- Toggle visibility for optional blocks.
- Add block only from approved block library.
- Theme tab: color scheme + font pair.
- Settings tab: slug, SEO, publish status.

Почему для MVP: пользователь не ломает layout, а только меняет порядок и видимость готовых секций.

### Центр

- Live preview в desktop/mobile widths.
- Click on block selects it.
- Sticky topbar with save status.
- Public preview opens in new tab-like mode.
- Empty states inside blocks: «Добавьте блюда», «Загрузите фото».

Почему для MVP: preview-first интерфейс снижает страх редактирования.

### Правая панель

- Form fields for selected block.
- Media picker/upload inline.
- Required fields highlighted.
- Block-specific validation.
- Save happens optimistic + explicit Save button.

Почему для MVP: property panel проще, чем inline editing, и лучше подходит для structured content.

### Menu editing UX

- Category list left, items right.
- Drag categories and dishes via dnd-kit.
- Quick add item.
- Tags as chips: `veg`, `spicy`, `new`.
- Price input stores decimal as string in UI.
- CSV import hidden behind secondary action or post-MVP flag.

### Autosave strategy

- Local editor state in Zustand.
- Dirty indicator per block.
- Debounced draft save every 2–3 seconds.
- Explicit «Сохранить» for user confidence.
- Publish requires validation.

### Mobile editor

Для MVP editor can be desktop-first. Public sites must be mobile-first from day one.

Почему: владельцы заведений часто наполняют сайт с laptop; полноценный mobile editor сильно увеличит scope.

---

# Этап 4. Реализация

## Repo structure

Single Next.js app in repository root.

```text
restlab/
  app/
    (auth)/
      login/page.tsx
      register/page.tsx
    (admin)/
      dashboard/page.tsx
      sites/[siteId]/editor/page.tsx
      sites/[siteId]/settings/page.tsx
      sites/new/page.tsx
    s/[slug]/page.tsx
    api/
      auth/[...nextauth]/route.ts
      sites/route.ts
      sites/[siteId]/route.ts
      sites/[siteId]/content/[blockKey]/route.ts
      sites/[siteId]/menu/route.ts
      sites/[siteId]/menu/reorder/route.ts
      public/sites/[slug]/bookings/route.ts
    layout.tsx
    page.tsx
  components/
    ui/
    editor/
    public-site/
  features/
    auth/
    editor/
    menu/
    media/
    public-site/
    sites/
  lib/
    auth.ts
    prisma.ts
    revalidate-site.ts
    slug.ts
    upload.ts
  prisma/
    schema.prisma
    migrations/
  public/
  middleware.ts
  package.json
  tailwind.config.ts
  tsconfig.json
```

Почему single app: меньше инфраструктуры, проще shared components/types, быстрее выйти к MVP.

## Sprint plan

Команда: 1 full-stack developer + 1 designer. Sprint = 2 недели.

| Sprint | Scope | Full-stack | Designer | Output |
| --- | --- | ---: | ---: | --- |
| 0 | Product spec, UX flows, design foundations | 2 дн | 4 дн | Specs, wireframes, tokens |
| 1 | Project setup, auth, Prisma, dashboard | 8 дн | 3 дн | Login/register, sites list |
| 2 | Wizard, templates registry, basic public renderer | 8 дн | 5 дн | Draft creation, 3 templates |
| 3 | Visual editor: blocks, Zustand state, save content | 9 дн | 4 дн | Hero/About/Gallery/Contacts editing |
| 4 | Menu CRUD, dnd-kit sorting, media upload | 10 дн | 3 дн | Menu manager, image pipeline |
| 5 | Publishing, subdomains, SEO, booking form/email | 9 дн | 2 дн | Published sites + bookings |
| 6 | QA, responsive polish, launch checklist, pricing gates | 6 дн | 3 дн | MVP release candidate |

Итого: ~52 full-stack days + ~24 design days.

Почему: core risk is editor + publishing. Их нужно закрыть до polish.

## Key code: Prisma schema

Use schema from Этап 2 as `prisma/schema.prisma`.

## Key code: subdomain middleware

Use middleware from Этап 2 as `middleware.ts`.

## Key code: Menu public block

```tsx
type MenuItemView = {
  id: string;
  title: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  tags: string[];
};

type MenuCategoryView = {
  id: string;
  title: string;
  items: MenuItemView[];
};

type MenuBlockProps = {
  categories: MenuCategoryView[];
};

const tagLabels: Record<string, string> = {
  veg: "Вег",
  spicy: "Острое",
  new: "Новинка",
};

export function MenuBlock({ categories }: MenuBlockProps) {
  if (categories.length === 0) {
    return null;
  }

  return (
    <section id="menu" className="bg-background px-4 py-16 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">Меню</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Попробуйте лучшее</h2>
        </div>

        <div className="space-y-12">
          {categories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-6 text-2xl font-semibold">{category.title}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                {category.items.map((item) => (
                  <article key={item.id} className="rounded-2xl border bg-card p-4 shadow-sm">
                    <div className="flex gap-4">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-24 w-24 rounded-xl object-cover"
                        />
                      ) : null}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <h4 className="font-medium">{item.title}</h4>
                          <span className="shrink-0 font-semibold">{item.price} ₽</span>
                        </div>
                        {item.description ? (
                          <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                        ) : null}
                        {item.tags.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span key={tag} className="rounded-full bg-muted px-2 py-1 text-xs">
                                {tagLabels[tag] ?? tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

Почему для MVP: компонент принимает уже подготовленную view model, не знает про Prisma и легко переиспользуется в preview/public renderer.

## Key code: Menu properties editor

```tsx
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableMenuItem = {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
};

type MenuItemEditorProps = {
  item: EditableMenuItem;
  onSave: (item: EditableMenuItem) => Promise<void>;
  onCancel: () => void;
};

export function MenuItemEditor({ item, onSave, onCancel }: MenuItemEditorProps) {
  const [draft, setDraft] = useState(item);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    setIsSaving(true);
    try {
      await onSave(draft);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Название</label>
        <Input
          value={draft.title}
          onChange={(event) => setDraft({ ...draft, title: event.target.value })}
          placeholder="Сырники"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Описание</label>
        <Textarea
          value={draft.description}
          onChange={(event) => setDraft({ ...draft, description: event.target.value })}
          placeholder="Со сметаной и вареньем"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Цена, ₽</label>
        <Input
          inputMode="decimal"
          value={draft.price}
          onChange={(event) => setDraft({ ...draft, price: event.target.value })}
          placeholder="390"
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>Отмена</Button>
        <Button onClick={handleSave} disabled={isSaving || draft.title.trim().length === 0}>
          {isSaving ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </div>
  );
}
```

Почему для MVP: editor keeps local draft, validates minimal required title, and delegates persistence upward.

## Key code: save content route

```ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";

const paramsSchema = z.object({
  siteId: z.string().min(1),
  blockKey: z.enum(["hero", "about", "menu", "gallery", "hours_map", "contacts", "booking", "seo"]),
});

const bodySchema = z.object({
  enabled: z.boolean(),
  sortOrder: z.number().int().min(0),
  data: z.record(z.unknown()),
});

type RouteContext = {
  params: {
    siteId: string;
    blockKey: string;
  };
};

export async function PUT(request: NextRequest, context: RouteContext) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const params = paramsSchema.parse(context.params);
  const body = bodySchema.parse(await request.json());

  const site = await prisma.site.findFirst({
    where: {
      id: params.siteId,
      userId: session.user.id,
    },
    select: {
      id: true,
      slug: true,
      status: true,
    },
  });

  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  const block = await prisma.siteContent.upsert({
    where: {
      siteId_blockKey: {
        siteId: site.id,
        blockKey: params.blockKey,
      },
    },
    create: {
      siteId: site.id,
      blockKey: params.blockKey,
      enabled: body.enabled,
      sortOrder: body.sortOrder,
      data: body.data,
    },
    update: {
      enabled: body.enabled,
      sortOrder: body.sortOrder,
      data: body.data,
    },
  });

  if (site.status === "published") {
    await revalidateSite(site.slug);
  }

  return NextResponse.json({ block });
}
```

Почему для MVP: route validates ownership, upserts block and revalidates published page in one simple path.

---

# Этап 5. Запуск

## Pre-release checklist

### Product readiness

- User can register and login.
- User can create site via wizard.
- At least 3 production-quality templates are available.
- Required blocks editable: Hero, About, Menu, Gallery, Hours/Map, Contacts, Booking.
- User can publish site to `slug.ourdomain.com`.
- Public site works from 320px to 1920px.
- Booking form sends email and stores booking.

### Technical QA

- Unit tests for validators, slug generation, template resolver.
- Integration tests for site CRUD, content save, menu CRUD, booking submit.
- E2E happy path: register -> create site -> edit -> publish -> submit booking.
- Lighthouse check for public pages.
- Image upload limits tested.
- Rate limit for booking endpoint.
- Basic spam protection for booking form.

### SEO

- `title` and `description` per site.
- OG image support.
- JSON-LD `Restaurant` / `CafeOrCoffeeShop` where applicable.
- `sitemap.xml` includes published sites only.
- `robots.txt` closes admin routes.
- Canonical URL uses subdomain.

### Monitoring

- Error tracking: Sentry.
- Logs: Vercel logs + DB logs.
- Uptime monitor for landing and sample published site.
- Email delivery monitoring.
- Alert on booking send failures.

### Data and backups

- Managed Postgres automated backups enabled.
- R2 bucket lifecycle policy configured.
- Manual restore runbook written.
- Media deletion policy defined.

### Security

- Password hashing with bcrypt/argon2.
- CSRF protection where needed.
- Auth checks on every `/api/sites/*` endpoint.
- File upload MIME/type/size validation.
- Booking endpoint rate-limited.
- No secrets in client bundle.

### Legal

- Privacy policy.
- Terms of service.
- Cookie notice if analytics/metrika enabled.
- Consent checkbox near booking form: personal data processing.

### Pricing limits

- Free: 1 site, RestLab branding, limited media storage.
- Paid: no branding, more storage, booking limits lifted, custom domain later.
- Admin UI shows upgrade prompts but payment can be post-MVP.

## Monetization after MVP

### Freemium

- 1 published site for free.
- RestLab watermark/footer branding.
- Limited media storage.
- Limited booking submissions per month.

Почему: low-friction acquisition for small cafes.

### Paid tier: 990 ₽/мес

- Remove branding.
- Unlimited booking submissions within fair use.
- More media storage.
- SEO settings unlocked.
- Priority templates.

Почему: clear value without needing online payments/delivery features.

### Pro tier later

- Custom domain.
- Analytics integrations: GA/Yandex Metrika.
- Multiple team members.
- Advanced booking settings.
- Seasonal promo blocks.

Вне MVP until core publishing flow proves demand.

### Add-ons later

- Template packs.
- Setup assistance by designer.
- Menu import service.
- Photo optimization package.
- Reservation integrations.

---

# Implementation order summary

1. Scaffold Next.js app with TypeScript, Tailwind, shadcn/ui, Prisma — done in PR #1.
2. Add auth and database-backed dashboard — next.
3. Add site wizard persistence and template registry — next.
4. Add public renderer and middleware — scaffold done; DB-backed rendering and production wildcard DNS remain.
5. Add editor with fixed blocks — scaffold done; real block forms and persistence remain.
6. Add menu CRUD and dnd-kit sorting — remaining.
7. Add media upload pipeline — remaining.
8. Add booking form and email notifications — remaining.
9. Add SEO settings and publish/revalidation — partially scaffolded; real per-site settings remain.
10. Run QA, polish responsive UI, add CI and prepare launch — remaining.

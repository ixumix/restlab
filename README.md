# RestLab

RestLab is an MVP website builder for HoReCa businesses: restaurants, cafes, bars, coffee shops, pizzerias and bakeries.

## Product spec

The 5-stage MVP specification is in [`docs/restlab-mvp-spec.md`](docs/restlab-mvp-spec.md).

## Current implementation status

Implemented in PR #1:

- Single Next.js 14 App Router app with TypeScript, Tailwind CSS, Prisma, Zustand, dnd-kit dependencies and basic UI primitives.
- Admin scaffold routes: landing, login, register, dashboard, onboarding wizard, editor, settings.
- Public renderer route `/s/[slug]` with demo site `Кафе Берёза`, menu block rendering, SEO metadata, JSON-LD, `robots.txt` and `sitemap.xml`.
- Prisma PostgreSQL schema for users, sites, content blocks, menu categories/items, bookings and media assets.
- Wildcard subdomain middleware that rewrites `slug.ourdomain.com` to `/s/[slug]`.
- API route skeletons for site creation, content saving and public bookings.

Still scaffold-only:

- Auth screens are static; NextAuth Credentials and password hashing are not wired yet.
- Dashboard, wizard, editor saves, bookings and publish flow use demo/static data instead of database persistence.
- Media upload/CDN, drag-and-drop menu sorting, booking email delivery and production infra are not implemented yet.

See the detailed remaining backlog in [`docs/restlab-mvp-spec.md#implementation-status-and-remaining-mvp-backlog`](docs/restlab-mvp-spec.md#implementation-status-and-remaining-mvp-backlog).

## Local development

```bash
npm install
npm run prisma:generate
npm run dev
```

Useful checks:

```bash
npm run lint
npm run typecheck
npm run build
```

Copy `.env.example` to `.env.local` and set real values before connecting the app to a database or auth provider.

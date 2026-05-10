# RestLab

RestLab is an MVP website builder for HoReCa businesses: restaurants, cafes, bars, coffee shops, pizzerias and bakeries.

## Product spec

The 5-stage MVP specification is in [`docs/restlab-mvp-spec.md`](docs/restlab-mvp-spec.md).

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

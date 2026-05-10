import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Image as ImageIcon,
  Layers,
  MapPin,
  Phone,
  Search,
  Sparkles,
  UtensilsCrossed
} from "lucide-react";

import { templates } from "@/lib/templates";
import { siteTypeLabels } from "@/lib/site-types";

const wizardSteps = [
  {
    id: "01",
    title: "Тип заведения",
    description:
      "Ресторан, кафе, бар, кофейня, пиццерия или пекарня — выбираем за один клик.",
    code: "type: 'restaurant'"
  },
  {
    id: "02",
    title: "Шаблон",
    description: "3–5 готовых дизайнов под каждый тип. Без верстальщика, без Figma.",
    code: "templateId: 'restaurant-modern-bistro'"
  },
  {
    id: "03",
    title: "Контент",
    description:
      "Hero, меню, галерея, часы+карта, контакты, бронь — фиксированные блоки в редакторе.",
    code: "POST /api/sites → 201 draft"
  }
];

const blocks = [
  { key: "hero", label: "Hero", icon: Sparkles, hint: "Слоган, фото, CTA" },
  { key: "menu", label: "Меню", icon: UtensilsCrossed, hint: "Категории и блюда" },
  { key: "gallery", label: "Галерея", icon: ImageIcon, hint: "Drag-n-drop фото" },
  { key: "hours", label: "Часы + карта", icon: Clock3, hint: "Embed карты, режим" },
  { key: "contacts", label: "Контакты", icon: Phone, hint: "Телефон, соцсети" },
  { key: "booking", label: "Бронь", icon: CalendarCheck, hint: "Форма + email-уведомление" },
  { key: "address", label: "Где мы", icon: MapPin, hint: "Адрес и метро" },
  { key: "seo", label: "SEO", icon: Search, hint: "OG, title, description" }
];

const why = [
  {
    title: "Subdomain publishing",
    description:
      "slug.ourdomain.com из коробки. Wildcard DNS + middleware — без custom domains пока."
  },
  {
    title: "JSONB + нормализация",
    description:
      "Контент-блоки в JSONB, меню и брони — нормализованные таблицы. Быстро эволюционируем без миграций на каждый чих."
  },
  {
    title: "ISR + кэш",
    description:
      "Public renderer на App Router с ISR. После Save кэш инвалидируется по slug."
  }
];

const supportedTypes = Object.entries(siteTypeLabels);

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen bg-radial-glow opacity-70 animate-pulse-glow"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-grid-soft bg-grid"
        style={{
          maskImage:
            "radial-gradient(60% 50% at 50% 0%, black, transparent)",
          WebkitMaskImage:
            "radial-gradient(60% 50% at 50% 0%, black, transparent)"
        }}
      />

      <header className="sticky top-0 z-50 border-b border-white/5 bg-zinc-950/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-amber-400" />
            <span className="text-base font-semibold tracking-tight">RestLab</span>
            <span className="ml-1 rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs uppercase tracking-widest text-zinc-400">
              MVP
            </span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-zinc-300 md:flex">
            <a href="#how" className="transition-colors hover:text-white">
              Как работает
            </a>
            <a href="#templates" className="transition-colors hover:text-white">
              Шаблоны
            </a>
            <a href="#blocks" className="transition-colors hover:text-white">
              Что внутри
            </a>
            <a href="#why" className="transition-colors hover:text-white">
              Почему так
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="hidden rounded-lg px-3 py-2 text-sm text-zinc-300 transition-colors hover:text-white sm:inline-flex"
            >
              Войти
            </Link>
            <Link
              href="/register"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-sm font-medium text-zinc-950 transition-transform hover:-translate-y-0.5"
            >
              Создать сайт
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-4 pb-32 pt-24 sm:px-6 lg:px-8 lg:pt-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs uppercase tracking-widest text-zinc-300">
            <Sparkles className="h-3 w-3 text-amber-400" />
            MVP · ранний доступ
          </span>
          <h1 className="mt-8 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-5xl font-semibold leading-none tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            Сайт ресторана.
            <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              За 15 минут. Без верстки.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base text-zinc-400 sm:text-lg">
            Тип заведения → шаблон → контент → публикация на поддомене. Hero, меню,
            галерея, часы, бронь — всё, что нужно посетителю, и ни одной кнопки больше.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/register"
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-medium text-zinc-950 shadow-2xl shadow-white/20 transition-transform hover:-translate-y-0.5"
            >
              Начать бесплатно
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#templates"
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 text-base font-medium text-zinc-100 transition-colors hover:bg-white/10"
            >
              Посмотреть шаблоны
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {supportedTypes.map(([value, label]) => (
              <span
                key={value}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative mx-auto mt-20 max-w-5xl">
          <div className="absolute inset-x-12 -top-6 -z-10 h-32 rounded-full bg-amber-500/30 blur-3xl" />
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/80 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 bg-zinc-950/60 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-red-500/70" />
              <span className="h-3 w-3 rounded-full bg-amber-400/70" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
              <span className="ml-3 font-mono text-xs text-zinc-500">
                cafe-bereza.ourdomain.com
              </span>
            </div>
            <div className="grid gap-0 sm:grid-cols-preview">
              <div className="border-b border-white/10 bg-zinc-950/50 p-4 sm:border-b-0 sm:border-r">
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  Блоки
                </p>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {blocks.slice(0, 6).map((block) => {
                    const Icon = block.icon;
                    return (
                      <li
                        key={block.key}
                        className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        <Icon className="h-3.5 w-3.5 text-amber-400" />
                        {block.label}
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="space-y-3 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                  Hero
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-white">
                  Кафе Берёза
                </h3>
                <p className="text-sm text-zinc-400">
                  Авторская кухня рядом с домом. Завтраки, кофе, бронирование столика.
                </p>
                <div className="flex gap-2 pt-2">
                  <span className="rounded-md bg-white px-3 py-1.5 text-xs font-medium text-zinc-950">
                    Забронировать стол
                  </span>
                  <span className="rounded-md border border-white/10 px-3 py-1.5 text-xs font-medium text-zinc-300">
                    Меню
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-amber-200/20 to-amber-700/40" />
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-rose-200/20 to-rose-700/30" />
                  <div className="aspect-square rounded-lg bg-gradient-to-br from-emerald-200/20 to-emerald-800/30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how"
        className="relative border-t border-white/5 bg-zinc-950 py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Как работает
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              3 шага от регистрации до published.
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Wizard снижает когнитивную нагрузку: за 1–2 минуты получаете рабочий draft,
              дальше редактируете контент в визуальном редакторе.
            </p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {wizardSteps.map((step) => (
              <div
                key={step.id}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition-colors hover:border-white/20 hover:bg-zinc-900"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  step {step.id}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{step.description}</p>
                <pre className="mt-5 overflow-x-auto rounded-lg border border-white/5 bg-zinc-950/80 p-3 font-mono text-xs text-amber-200">
                  <code>{step.code}</code>
                </pre>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="templates"
        className="relative border-t border-white/5 bg-zinc-950 py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-baseline justify-between gap-4 sm:flex-row">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
                Шаблоны
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Не «универсальный конструктор». Дизайны под индустрию.
              </h2>
              <p className="mt-4 text-base text-zinc-400">
                В MVP — стартовый набор. Будем добавлять под каждый тип заведения.
              </p>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
            >
              Запустить wizard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
        <div className="relative mt-12 overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-zinc-950 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-zinc-950 to-transparent"
          />
          <div className="flex w-max gap-4 animate-marquee">
            {[...templates, ...templates, ...templates].map((template, idx) => (
              <article
                key={`${template.id}-${idx}`}
                className="w-80 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60"
              >
                <div
                  className="h-36 w-full"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]}, ${template.colors[2] ?? template.colors[1]})`
                  }}
                />
                <div className="space-y-3 p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-white">
                      {template.name}
                    </h3>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs uppercase tracking-widest text-zinc-400">
                      {siteTypeLabels[template.type]}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400">{template.mood}</p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-1.5">
                      {template.colors.map((color) => (
                        <span
                          key={color}
                          className="h-5 w-5 rounded-full border border-white/10"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs text-zinc-500">
                      {template.fontPair}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="blocks"
        className="relative border-t border-white/5 bg-zinc-950 py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Что внутри
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Фиксированные блоки. Никакого пустого canvas.
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Безопаснее для качества дизайна, быстрее в реализации, проще владельцу.
              Если нужно «свободно расставить квадратики» — RestLab пока не для вас.
            </p>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {blocks.map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.key}
                  className="group rounded-xl border border-white/10 bg-zinc-900/60 p-5 transition-all hover:-translate-y-0.5 hover:border-amber-400/40 hover:bg-zinc-900"
                >
                  <Icon className="h-5 w-5 text-amber-400" />
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {block.label}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">{block.hint}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="why" className="relative border-t border-white/5 bg-zinc-950 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
              Под капотом
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Скучный, надёжный стек.
            </h2>
            <p className="mt-4 text-base text-zinc-400">
              Next.js 14 App Router · Postgres + Prisma · NextAuth credentials · ISR на
              публичном рендерере. Никакого vendor-lock и магии.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {why.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6"
              >
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/5 bg-zinc-950 py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Готовы запустить{" "}
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">
              первый сайт?
            </span>
          </h2>
          <p className="mt-5 text-base text-zinc-400">
            Регистрация по email и паролю. Дальше wizard, draft и редактор. Без сложных
            подписок, биллинг настроим позже.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/register"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-medium text-zinc-950 transition-transform hover:-translate-y-0.5"
            >
              Создать аккаунт
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex h-12 items-center rounded-xl border border-white/10 bg-white/5 px-6 text-base font-medium text-zinc-100 transition-colors hover:bg-white/10"
            >
              У меня уже есть аккаунт
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 bg-zinc-950 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-amber-400" />
            <span className="font-medium text-zinc-300">RestLab</span>
            <span className="font-mono text-xs text-zinc-600">/ MVP</span>
          </div>
          <p className="font-mono text-xs">
            © {new Date().getFullYear()} · конструктор для HoReCa
          </p>
        </div>
      </footer>
    </main>
  );
}

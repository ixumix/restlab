import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  Clock3,
  Eye,
  Image as ImageIcon,
  Menu,
  MapPin,
  Phone,
  Search,
  Sparkles,
  UtensilsCrossed
} from "lucide-react";

import { BendyButton } from "@/components/landing/bendy-button";
import { templates } from "@/lib/templates";
import { siteTypeLabels } from "@/lib/site-types";

const wizardSteps = [
  {
    id: "01",
    title: "Тип заведения",
    description:
      "Ресторан, кафе, бар, кофейня, пиццерия или пекарня — выбираем за один клик. От типа зависит набор шаблонов и блоков."
  },
  {
    id: "02",
    title: "Шаблон",
    description:
      "3–5 готовых дизайнов под каждый тип. Без верстальщика, без Figma, без бесконечного канваса."
  },
  {
    id: "03",
    title: "Контент",
    description:
      "Hero, меню, галерея, часы+карта, контакты, бронь — фиксированные блоки. Заполняете и публикуете на slug.ourdomain.com."
  }
];

const blocks = [
  { key: "hero", label: "Hero", icon: Sparkles, hint: "Слоган, фото, CTA" },
  { key: "menu", label: "Меню", icon: UtensilsCrossed, hint: "Категории и блюда" },
  { key: "gallery", label: "Галерея", icon: ImageIcon, hint: "Drag-n-drop фото" },
  { key: "hours", label: "Часы + карта", icon: Clock3, hint: "Embed карты, режим работы" },
  { key: "contacts", label: "Контакты", icon: Phone, hint: "Телефон, соцсети" },
  { key: "booking", label: "Бронь", icon: CalendarCheck, hint: "Форма + email-уведомление" },
  { key: "address", label: "Где мы", icon: MapPin, hint: "Адрес и метро" },
  { key: "seo", label: "SEO", icon: Search, hint: "OG, title, description" }
];

const stack = [
  {
    title: "Subdomain publishing",
    description:
      "slug.ourdomain.com из коробки. Wildcard DNS + middleware — без custom domains пока."
  },
  {
    title: "JSONB + нормализация",
    description:
      "Контент-блоки в JSONB, меню и брони — нормализованные таблицы. Эволюционируем без миграций на каждый чих."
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
    <main className="bg-white text-zinc-900">
      <section className="relative isolate min-h-screen overflow-hidden text-white">
        <div aria-hidden className="absolute inset-0 -z-30 bg-hero-warm animate-hero-breathe" />
        <div aria-hidden className="absolute inset-0 -z-20 bg-hero-grain opacity-40" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-hero-vignette" />

        <header className="absolute inset-x-0 top-0 z-20">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
            <Link href="/" className="flex flex-col leading-none tracking-tight">
              <span className="text-sm font-semibold uppercase tracking-pill text-white">
                Rest
              </span>
              <span className="mt-0.5 text-sm font-semibold uppercase tracking-pill text-white">
                Lab
              </span>
            </Link>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="#how"
                aria-label="Превью продукта"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Eye className="h-4 w-4" />
              </a>
              <BendyButton
                href="/login"
                label="Личный кабинет"
                variant="solid"
                className="hidden sm:inline-flex"
              />
              <button
                type="button"
                aria-label="Меню"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-32 text-center">
          <h1 className="text-balance font-semibold tracking-editorial text-white">
            <span className="block text-4xl leading-tight sm:text-6xl lg:text-7xl">
              Сайт ресторана,
            </span>
            <span className="block text-4xl leading-tight sm:text-6xl lg:text-7xl">
              где меню и гости
            </span>
            <span className="block text-4xl leading-tight sm:text-6xl lg:text-7xl">
              всегда{" "}
              <span className="text-brand-violet-soft">в центре</span>
            </span>
          </h1>

          <div className="mt-14 flex flex-col items-center gap-3">
            <span aria-hidden className="block h-2.5 w-2.5 rounded-full bg-white" />
            <span aria-hidden className="block h-12 w-px bg-white/40" />
            <BendyButton href="/register" label="Создать сайт" variant="solid" />
            <BendyButton href="#templates" label="Посмотреть шаблоны" variant="ghost" />
          </div>

          <p className="mt-16 max-w-md text-sm text-white/70">
            MVP-конструктор для HoReCa. Тип → шаблон → контент → публикация на поддомене.
          </p>
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white py-28 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-pill text-brand-violet">
                Что это
              </p>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-editorial text-zinc-950 sm:text-5xl lg:text-6xl">
                Конструктор для тех, кому важна еда,
                <span className="text-zinc-400"> а не вёрстка.</span>
              </h2>
            </div>
            <ul className="grid gap-2 text-sm text-zinc-600 sm:grid-cols-2 md:max-w-sm">
              {supportedTypes.map(([value, label]) => (
                <li
                  key={value}
                  className="flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2"
                >
                  <span className="block h-1.5 w-1.5 rounded-full bg-brand-violet" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="how" className="bg-white py-28 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="block h-2 w-2 rounded-full bg-brand-violet" />
            <p className="font-mono text-xs uppercase tracking-pill text-brand-violet">
              Как работает
            </p>
          </div>
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-editorial text-zinc-950 sm:text-5xl lg:text-6xl">
            Три шага
            <span className="text-zinc-400"> от регистрации до published.</span>
          </h2>

          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 md:grid-cols-3">
            {wizardSteps.map((step) => (
              <li
                key={step.id}
                className="flex flex-col gap-6 bg-white p-8 sm:p-10"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-pill text-zinc-500">
                    Шаг
                  </span>
                  <span className="text-7xl font-semibold leading-none tracking-editorial text-zinc-300">
                    {step.id}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="templates" className="bg-zinc-950 py-28 text-white sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="block h-2 w-2 rounded-full bg-brand-violet-soft" />
                <p className="font-mono text-xs uppercase tracking-pill text-brand-violet-soft">
                  Шаблоны
                </p>
              </div>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-editorial sm:text-5xl lg:text-6xl">
                Дизайны под индустрию,
                <span className="text-white/40"> не «универсальный конструктор».</span>
              </h2>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-pill transition-colors hover:border-white hover:bg-white/10 md:self-auto"
            >
              Запустить wizard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {templates.map((template) => (
              <article
                key={template.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/60 transition-colors hover:border-white/20"
              >
                <div
                  className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${template.colors[0]}, ${template.colors[1]}, ${template.colors[2] ?? template.colors[1]})`
                  }}
                />
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-pill text-white/40">
                      {siteTypeLabels[template.type]}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      {template.fontPair}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {template.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/60">
                    {template.mood}
                  </p>
                  <div className="mt-auto flex items-center gap-2 pt-2">
                    {template.colors.map((color) => (
                      <span
                        key={color}
                        className="h-6 w-6 rounded-full border border-white/10"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blocks" className="bg-brand-paper py-28 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="block h-2 w-2 rounded-full bg-brand-violet" />
            <p className="font-mono text-xs uppercase tracking-pill text-brand-violet">
              Что внутри
            </p>
          </div>
          <h2 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-editorial text-zinc-950 sm:text-5xl lg:text-6xl">
            Фиксированные блоки.
            <span className="text-zinc-400"> Никакого пустого canvas.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600">
            Безопаснее для качества дизайна, быстрее в реализации, проще владельцу.
            Если нужно «свободно расставить квадратики» — RestLab пока не для вас.
          </p>

          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-4">
            {blocks.map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.key}
                  className="group flex flex-col gap-4 bg-white p-6 transition-colors hover:bg-zinc-50 sm:p-8"
                >
                  <Icon className="h-5 w-5 text-brand-violet" />
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950">
                    {block.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-500">
                    {block.hint}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-28 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex items-center gap-3">
            <span className="block h-2 w-2 rounded-full bg-brand-violet" />
            <p className="font-mono text-xs uppercase tracking-pill text-brand-violet">
              Под капотом
            </p>
          </div>
          <h2 className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-editorial text-zinc-950 sm:text-5xl lg:text-6xl">
            Скучный, надёжный стек.
            <span className="text-zinc-400">
              {" "}Next.js 14 · Postgres · Prisma · NextAuth · ISR.
            </span>
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {stack.map((item) => (
              <div key={item.title} className="border-t border-zinc-200 pt-6">
                <h3 className="text-xl font-semibold tracking-tight text-zinc-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-violet text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-hero-grain opacity-20"
        />
        <div className="mx-auto max-w-7xl px-6 py-32 sm:px-10 sm:py-40">
          <div className="max-w-4xl">
            <p className="font-mono text-xs uppercase tracking-pill text-white/70">
              Готовы начать
            </p>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-editorial sm:text-5xl lg:text-7xl">
              Запустите первый сайт
              <span className="text-white/60"> сегодня.</span>
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80">
              Регистрация по email и паролю. Дальше wizard, draft и редактор.
              Без сложных подписок — биллинг настроим позже.
            </p>
            <div className="mt-12 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <BendyButton
                href="/register"
                label="Создать аккаунт"
                variant="solid"
              />
              <BendyButton
                href="/login"
                label="Уже есть аккаунт"
                variant="ghost"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-zinc-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 md:grid-cols-footer">
          <div>
            <Link href="/" className="flex flex-col leading-none tracking-tight">
              <span className="text-sm font-semibold uppercase tracking-pill">Rest</span>
              <span className="mt-0.5 text-sm font-semibold uppercase tracking-pill">Lab</span>
            </Link>
            <p className="mt-6 max-w-xs text-sm text-white/50">
              Конструктор сайтов для ресторанов, кафе, баров, кофеен, пиццерий и пекарен.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-pill text-white/40">
              Продукт
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#how" className="text-white/80 hover:text-white">
                  Как работает
                </a>
              </li>
              <li>
                <a href="#templates" className="text-white/80 hover:text-white">
                  Шаблоны
                </a>
              </li>
              <li>
                <a href="#blocks" className="text-white/80 hover:text-white">
                  Блоки
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-pill text-white/40">
              Аккаунт
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/login" className="text-white/80 hover:text-white">
                  Войти
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-white/80 hover:text-white">
                  Регистрация
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-white/80 hover:text-white">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-pill text-white/40">
              Статус
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/60">
              <li>MVP · ранний доступ</li>
              <li>Subdomain publishing</li>
              <li>Email уведомления</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/40 sm:flex-row sm:px-10">
            <span>© 2026 RestLab — конструктор для HoReCa</span>
            <span className="font-mono uppercase tracking-pill">v0.1 · MVP</span>
          </div>
        </div>
      </footer>
    </main>
  );
}

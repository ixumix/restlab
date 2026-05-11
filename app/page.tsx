import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="text-lg font-semibold">RestLab</span>
        <nav className="flex items-center gap-2">
          <Button asChild variant="ghost">
            <Link href="/login">Войти</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Создать сайт</Link>
          </Button>
        </nav>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Сайт для ресторана за 15 минут
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Выберите шаблон, заполните меню и опубликуйте сайт на собственном
          поддомене — без вёрстки и дизайнера.
        </p>
        <Button asChild size="lg">
          <Link href="/register">Создать бесплатно</Link>
        </Button>

        <section className="mt-12 grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          <div className="rounded-lg border p-6">
            <h3 className="font-medium">Шаблон ресторан</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Премиальный минимализм, Hero, signature menu.
            </p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-medium">Шаблон кофейня</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Уютная типографика, акцент на меню и локацию.
            </p>
          </div>
          <div className="rounded-lg border p-6">
            <h3 className="font-medium">Шаблон бар</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Тёмный лофт, контрастные CTA, nightlife-галерея.
            </p>
          </div>
        </section>

        <section className="mt-12 max-w-2xl text-sm text-muted-foreground">
          Как это работает: выбираете тип заведения → выбираете шаблон →
          заполняете контент → публикуете на slug.{process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "restlab.local"}.
        </section>
      </main>

      <footer className="border-t px-6 py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} RestLab
      </footer>
    </div>
  );
}

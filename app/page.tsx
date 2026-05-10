import Link from "next/link";
import { ArrowRight, Blocks, Globe2, Utensils } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { templates } from "@/lib/templates";

const features = [
  {
    title: "Wizard за 15 минут",
    description: "Тип заведения, шаблон, название и готовый draft сайта.",
    icon: Blocks
  },
  {
    title: "Меню как core",
    description: "Категории, блюда, цены, метки и drag-n-drop сортировка.",
    icon: Utensils
  },
  {
    title: "Публикация на поддомене",
    description: "Wildcard subdomain и public renderer для быстрых SEO-friendly страниц.",
    icon: Globe2
  }
];

export default function HomePage() {
  return (
    <main>
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            RestLab
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/login" className="text-sm text-muted-foreground hover:text-foreground">
              Войти
            </Link>
            <Link
              href="/register"
              className={cn(
                "inline-flex h-10 items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              )}
            >
              Создать сайт
            </Link>
          </nav>
        </header>

        <div className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-medium uppercase tracking-wide text-muted-foreground">HoReCa website builder</p>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Сайт ресторана за 15 минут без верстки</h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Выберите тип заведения, шаблон и заполните готовые блоки: Hero, меню, галерея, контакты, карту и бронь.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/sites/new"
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-2 text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                )}
              >
                Начать бесплатно <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/s/cafe-bereza"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-xl bg-muted px-6 py-2 text-base font-medium text-foreground transition-colors hover:bg-muted/80"
                )}
              >
                Смотреть demo
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            {templates.map((template) => (
              <Card key={template.id}>
                <CardHeader>
                  <CardTitle>{template.name}</CardTitle>
                  <CardDescription>{template.mood}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2">
                    {template.colors.map((color) => (
                      <span key={color} className="h-8 w-8 rounded-full border" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{template.fontPair}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid gap-4 pb-10 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title}>
                <CardHeader>
                  <Icon className="h-6 w-6" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>
    </main>
  );
}

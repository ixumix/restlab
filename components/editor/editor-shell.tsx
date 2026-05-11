"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore, type EditorBlockKey } from "@/features/editor/editor-store";
import {
  blockLabels,
  siteTypeLabels,
  type PublicSiteView,
} from "@/lib/site-types";
import { cn } from "@/lib/utils";

const blockOrder: EditorBlockKey[] = [
  "hero",
  "about",
  "menu",
  "gallery",
  "hours_map",
  "contacts",
  "booking",
];

type EditorShellProps = {
  site: PublicSiteView;
  rootDomain: string;
};

export function EditorShell({ site, rootDomain }: EditorShellProps) {
  const hydrate = useEditorStore((state) => state.hydrate);
  const selectedBlock = useEditorStore((state) => state.selectedBlock);
  const previewMode = useEditorStore((state) => state.previewMode);
  const dirty = useEditorStore((state) => state.dirty);
  const isSaving = useEditorStore((state) => state.isSaving);
  const isPublishing = useEditorStore((state) => state.isPublishing);
  const status = useEditorStore((state) => state.status);
  const slug = useEditorStore((state) => state.slug);
  const toast = useEditorStore((state) => state.toast);
  const selectBlock = useEditorStore((state) => state.selectBlock);
  const setPreviewMode = useEditorStore((state) => state.setPreviewMode);
  const saveAll = useEditorStore((state) => state.saveAll);
  const publish = useEditorStore((state) => state.publish);
  const unpublish = useEditorStore((state) => state.unpublish);

  useEffect(() => {
    hydrate(site, rootDomain);
  }, [site, rootDomain, hydrate]);

  const isDirty = dirty.length > 0;
  const isPublished = status === "published";
  const publicHref = `/s/${slug}` as Route;
  const publicLabel = `${slug}.${rootDomain}`;

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="flex flex-col gap-3 border-b bg-card px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">
            ← Dashboard
          </Link>
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {siteTypeLabels[site.type]} · {isPublished ? "опубликован" : "черновик"}
            </p>
            <h1 className="text-xl font-semibold leading-tight">{publicLabel}</h1>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl bg-muted p-1">
            <button
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium",
                previewMode === "desktop" ? "bg-background shadow-sm" : "text-muted-foreground",
              )}
              onClick={() => setPreviewMode("desktop")}
              type="button"
            >
              Desktop
            </button>
            <button
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium",
                previewMode === "mobile" ? "bg-background shadow-sm" : "text-muted-foreground",
              )}
              onClick={() => setPreviewMode("mobile")}
              type="button"
            >
              Mobile
            </button>
          </div>
          <Link
            href={publicHref}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "inline-flex h-10 items-center justify-center rounded-xl bg-muted px-4 text-sm font-medium hover:bg-muted/80",
              isPublished ? "" : "pointer-events-none opacity-50",
            )}
          >
            Предпросмотр
          </Link>
          <Button variant="secondary" onClick={saveAll} disabled={!isDirty || isSaving}>
            {isSaving ? "Сохраняем..." : "Сохранить"}
          </Button>
          {isPublished ? (
            <Button variant="ghost" onClick={unpublish} disabled={isPublishing}>
              Снять с публикации
            </Button>
          ) : null}
          <Button onClick={publish} disabled={isPublishing}>
            {isPublishing ? "Публикуем..." : isPublished ? "Переопубликовать" : "Опубликовать"}
          </Button>
        </div>
      </header>

      {toast ? (
        <div
          className={cn(
            "border-b px-6 py-2 text-sm",
            toast.type === "success"
              ? "bg-emerald-50 text-emerald-900"
              : "bg-red-50 text-red-900",
          )}
        >
          {toast.text}
        </div>
      ) : null}

      <div className="grid min-h-[calc(100vh-4.5rem)] grid-cols-1 lg:grid-cols-[16rem_1fr_22rem]">
        <aside className="border-r bg-card p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">Блоки</p>
          <div className="space-y-1">
            {blockOrder.map((key) => {
              const isActive = selectedBlock === key;
              const isBlockDirty = dirty.includes(key as never);
              return (
                <button
                  key={key}
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors",
                    isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                  onClick={() => selectBlock(key)}
                >
                  <span>{blockLabels[key]}</span>
                  {isBlockDirty ? (
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        isActive ? "bg-primary-foreground" : "bg-amber-500",
                      )}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </aside>

        <main className="overflow-x-auto bg-muted/30 p-6">
          <EditorPreview previewMode={previewMode} type={site.type} menuCount={site.menu.length} />
        </main>

        <aside className="border-l bg-card p-4 lg:p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Свойства</p>
              <h2 className="text-base font-semibold">{blockLabels[selectedBlock]}</h2>
            </div>
            {dirty.includes(selectedBlock as never) ? (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                не сохранено
              </span>
            ) : null}
          </div>
          <BlockEditor selectedBlock={selectedBlock} />
        </aside>
      </div>
    </div>
  );
}

function EditorPreview({
  previewMode,
  type,
  menuCount,
}: {
  previewMode: "desktop" | "mobile";
  type: PublicSiteView["type"];
  menuCount: number;
}) {
  const hero = useEditorStore((state) => state.content.hero);
  const about = useEditorStore((state) => state.content.about);
  const contacts = useEditorStore((state) => state.content.contacts);
  const hoursMap = useEditorStore((state) => state.content.hours_map);
  const booking = useEditorStore((state) => state.content.booking);

  return (
    <div
      className={cn(
        "mx-auto overflow-hidden rounded-3xl border bg-background shadow-sm",
        previewMode === "mobile" ? "max-w-sm" : "max-w-5xl",
      )}
    >
      <section className="bg-primary px-6 py-12 text-primary-foreground sm:px-10 sm:py-16">
        <p className="text-xs uppercase tracking-wide opacity-80">{siteTypeLabels[type]}</p>
        <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">
          {hero.title || "Название заведения"}
        </h2>
        <p className="mt-4 max-w-xl text-sm opacity-90 sm:text-base">
          {hero.subtitle || "Короткий слоган: какие гости, какая кухня, чем мы отличаемся."}
        </p>
        <span className="mt-6 inline-flex items-center justify-center rounded-xl bg-background px-4 py-2 text-sm font-medium text-foreground">
          {hero.ctaLabel || "Забронировать"}
        </span>
      </section>

      <section className="space-y-2 border-t px-6 py-10 sm:px-10">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">О заведении</p>
        <h3 className="text-2xl font-semibold">{about.title || "Несколько слов о нас"}</h3>
        <p className="text-sm text-muted-foreground">
          {about.text || "Расскажите гостям, чем уникально ваше заведение."}
        </p>
      </section>

      <section className="border-t px-6 py-10 sm:px-10">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Меню</p>
        <h3 className="mt-1 text-2xl font-semibold">Меню заведения</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          {menuCount > 0
            ? `${menuCount} категории. Управление меню скоро будет здесь.`
            : "Пока пусто. В следующем спринте здесь появится менеджер меню."}
        </p>
      </section>

      <section className="grid gap-6 border-t px-6 py-10 sm:grid-cols-2 sm:px-10">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Где мы</p>
          <h3 className="mt-1 text-xl font-semibold">{contacts.address || "Адрес заведения"}</h3>
          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            {hoursMap.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>
        <div className="rounded-2xl bg-muted p-8 text-center text-sm text-muted-foreground">
          {hoursMap.mapEmbedUrl ? "Карта подключена" : "Карта подключится, когда вы добавите embed"}
        </div>
      </section>

      <section className="grid gap-4 border-t px-6 py-10 sm:grid-cols-2 sm:px-10">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Контакты</p>
          <p className="mt-2 text-sm">{contacts.phone || "Телефон не указан"}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
            {contacts.instagram ? <span>IG: {contacts.instagram}</span> : null}
            {contacts.telegram ? <span>TG: {contacts.telegram}</span> : null}
            {contacts.whatsapp ? <span>WA: {contacts.whatsapp}</span> : null}
          </div>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Бронь</p>
          <p className="mt-1 text-sm">
            {booking.enabled ? "Форма брони активна" : "Форма брони отключена"}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{booking.successMessage}</p>
        </div>
      </section>
    </div>
  );
}

function BlockEditor({ selectedBlock }: { selectedBlock: EditorBlockKey }) {
  switch (selectedBlock) {
    case "hero":
      return <HeroEditor />;
    case "about":
      return <AboutEditor />;
    case "contacts":
      return <ContactsEditor />;
    case "hours_map":
      return <HoursMapEditor />;
    case "booking":
      return <BookingEditor />;
    case "menu":
      return (
        <PlaceholderEditor
          title="Менеджер меню"
          description="Категории и блюда подключатся в следующем спринте. Сейчас редактор показывает заглушку."
        />
      );
    case "gallery":
      return (
        <PlaceholderEditor
          title="Галерея"
          description="Загрузка изображений (Cloudflare R2) и сортировка появятся в следующем спринте."
        />
      );
    default:
      return null;
  }
}

function HeroEditor() {
  const hero = useEditorStore((state) => state.content.hero);
  const patch = useEditorStore((state) => state.patchHero);
  return (
    <div className="space-y-4">
      <Field label="Название">
        <Input
          value={hero.title}
          onChange={(event) => patch({ title: event.target.value })}
          maxLength={120}
        />
      </Field>
      <Field label="Слоган">
        <Textarea
          value={hero.subtitle}
          onChange={(event) => patch({ subtitle: event.target.value })}
          maxLength={240}
        />
      </Field>
      <Field label="Текст кнопки">
        <Input
          value={hero.ctaLabel}
          onChange={(event) => patch({ ctaLabel: event.target.value })}
          maxLength={60}
        />
      </Field>
    </div>
  );
}

function AboutEditor() {
  const about = useEditorStore((state) => state.content.about);
  const patch = useEditorStore((state) => state.patchAbout);
  return (
    <div className="space-y-4">
      <Field label="Заголовок">
        <Input
          value={about.title}
          onChange={(event) => patch({ title: event.target.value })}
          maxLength={120}
        />
      </Field>
      <Field label="Текст">
        <Textarea
          value={about.text}
          onChange={(event) => patch({ text: event.target.value })}
          className="min-h-32"
        />
      </Field>
    </div>
  );
}

function ContactsEditor() {
  const contacts = useEditorStore((state) => state.content.contacts);
  const patch = useEditorStore((state) => state.patchContacts);
  return (
    <div className="space-y-4">
      <Field label="Телефон">
        <Input
          value={contacts.phone}
          onChange={(event) => patch({ phone: event.target.value })}
          placeholder="+7 999 000 00 00"
        />
      </Field>
      <Field label="Адрес">
        <Input
          value={contacts.address}
          onChange={(event) => patch({ address: event.target.value })}
          placeholder="Москва, ул. Примерная, 1"
        />
      </Field>
      <Field label="Instagram">
        <Input
          value={contacts.instagram}
          onChange={(event) => patch({ instagram: event.target.value })}
          placeholder="@cafebereza"
        />
      </Field>
      <Field label="Telegram">
        <Input
          value={contacts.telegram}
          onChange={(event) => patch({ telegram: event.target.value })}
          placeholder="@cafebereza"
        />
      </Field>
      <Field label="WhatsApp">
        <Input
          value={contacts.whatsapp}
          onChange={(event) => patch({ whatsapp: event.target.value })}
          placeholder="+7 999 000 00 00"
        />
      </Field>
    </div>
  );
}

function HoursMapEditor() {
  const hoursMap = useEditorStore((state) => state.content.hours_map);
  const patch = useEditorStore((state) => state.patchHoursMap);
  const linesValue = hoursMap.lines.join("\n");
  return (
    <div className="space-y-4">
      <Field
        label="Часы работы"
        hint="По строке на день, например «Пн–Пт 09:00–22:00»."
      >
        <Textarea
          value={linesValue}
          onChange={(event) =>
            patch({
              lines: event.target.value
                .split("\n")
                .map((line) => line.trimEnd())
                .filter((line, index, arr) => line.length > 0 || index === arr.length - 1),
            })
          }
          className="min-h-32"
        />
      </Field>
      <Field label="Карта (embed URL)" hint="Скопируйте URL из Yandex или Google Maps embed.">
        <Input
          value={hoursMap.mapEmbedUrl}
          onChange={(event) => patch({ mapEmbedUrl: event.target.value })}
          placeholder="https://yandex.ru/map-widget/..."
        />
      </Field>
    </div>
  );
}

function BookingEditor() {
  const booking = useEditorStore((state) => state.content.booking);
  const patch = useEditorStore((state) => state.patchBooking);
  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={booking.enabled}
          onChange={(event) => patch({ enabled: event.target.checked })}
          className="h-4 w-4"
        />
        Показывать форму брони на сайте
      </label>
      <Field label="Сообщение после отправки">
        <Textarea
          value={booking.successMessage}
          onChange={(event) => patch({ successMessage: event.target.value })}
          maxLength={240}
        />
      </Field>
    </div>
  );
}

function PlaceholderEditor({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed bg-muted/30 p-4 text-sm text-muted-foreground">
      <p className="font-medium text-foreground">{title}</p>
      <p className="mt-2">{description}</p>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  const id = useMemo(() => `field-${Math.random().toString(36).slice(2, 9)}`, []);
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div id={id}>{children}</div>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

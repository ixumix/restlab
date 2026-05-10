"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore, type EditorBlockKey } from "@/features/editor/editor-store";
import type { PublicSiteView } from "@/lib/site-types";

const blocks: Array<{ key: EditorBlockKey; label: string }> = [
  { key: "hero", label: "Hero" },
  { key: "about", label: "О заведении" },
  { key: "menu", label: "Меню" },
  { key: "gallery", label: "Галерея" },
  { key: "hours_map", label: "Часы + карта" },
  { key: "contacts", label: "Контакты" },
  { key: "booking", label: "Бронь" }
];

type EditorShellProps = {
  site: PublicSiteView;
};

export function EditorShell({ site }: EditorShellProps) {
  const { selectedBlock, previewMode, dirtyBlocks, selectBlock, setPreviewMode, markDirty, markSaved } = useEditorStore();
  const selected = blocks.find((block) => block.key === selectedBlock) ?? blocks[0];

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="flex items-center justify-between border-b bg-card px-6 py-4">
        <div>
          <p className="text-sm text-muted-foreground">Редактор</p>
          <h1 className="text-xl font-semibold">{site.title}</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant={previewMode === "desktop" ? "default" : "secondary"} onClick={() => setPreviewMode("desktop")}>
            Desktop
          </Button>
          <Button variant={previewMode === "mobile" ? "default" : "secondary"} onClick={() => setPreviewMode("mobile")}>
            Mobile
          </Button>
          <Button variant="secondary">Preview</Button>
          <Button>Publish</Button>
        </div>
      </header>

      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[16rem_1fr_22rem]">
        <aside className="border-r bg-card p-4">
          <p className="mb-3 text-sm font-medium text-muted-foreground">Блоки</p>
          <div className="space-y-2">
            {blocks.map((block) => (
              <button
                key={block.key}
                className={`w-full rounded-xl px-3 py-2 text-left text-sm ${selectedBlock === block.key ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
                onClick={() => selectBlock(block.key)}
              >
                {block.label}
              </button>
            ))}
          </div>
        </aside>

        <main className="p-6">
          <div className={previewMode === "mobile" ? "mx-auto max-w-sm" : "mx-auto max-w-4xl"}>
            <Card className="overflow-hidden">
              <section className="bg-primary px-6 py-16 text-primary-foreground">
                <p className="text-sm uppercase tracking-wide opacity-80">{site.type}</p>
                <h2 className="mt-3 text-4xl font-bold">{site.hero.title}</h2>
                <p className="mt-4 max-w-2xl opacity-90">{site.hero.subtitle}</p>
                <Button className="mt-6" variant="secondary">
                  {site.hero.ctaLabel}
                </Button>
              </section>
              <section className="space-y-4 p-6">
                <h3 className="text-2xl font-semibold">{site.about.title}</h3>
                <p className="text-muted-foreground">{site.about.text}</p>
              </section>
              <section className="border-t p-6">
                <h3 className="text-2xl font-semibold">Меню</h3>
                <p className="mt-2 text-sm text-muted-foreground">{site.menu.length} категории готовы к редактированию.</p>
              </section>
            </Card>
          </div>
        </main>

        <aside className="border-l bg-card p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Свойства</p>
              <h2 className="font-semibold">{selected.label}</h2>
            </div>
            {dirtyBlocks.includes(selected.key) ? <span className="text-xs text-muted-foreground">draft</span> : null}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Название</label>
              <Input defaultValue={site.hero.title} onChange={() => markDirty(selected.key)} />
            </div>
            <div>
              <label className="text-sm font-medium">Описание</label>
              <Textarea defaultValue={site.hero.subtitle} onChange={() => markDirty(selected.key)} />
            </div>
            <Button className="w-full" onClick={() => markSaved(selected.key)}>
              Сохранить блок
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

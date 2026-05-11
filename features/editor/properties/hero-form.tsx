"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type HeroData = {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImageUrl?: string | null;
};

export function HeroForm({ data }: { data: Record<string, unknown> }) {
  const d = data as HeroData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Название" htmlFor="hero-title">
        <Input
          id="hero-title"
          value={d.title ?? ""}
          onChange={(e) => update("hero", { title: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Слоган" htmlFor="hero-subtitle">
        <Textarea
          id="hero-subtitle"
          value={d.subtitle ?? ""}
          onChange={(e) => update("hero", { subtitle: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="CTA текст" htmlFor="hero-cta">
        <Input
          id="hero-cta"
          value={d.ctaText ?? ""}
          onChange={(e) => update("hero", { ctaText: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="CTA ссылка (якорь)" htmlFor="hero-cta-href">
        <Input
          id="hero-cta-href"
          value={d.ctaHref ?? ""}
          placeholder="#booking"
          onChange={(e) => update("hero", { ctaHref: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Фоновое изображение (URL)" htmlFor="hero-bg">
        <Input
          id="hero-bg"
          value={d.backgroundImageUrl ?? ""}
          placeholder="https://..."
          onChange={(e) =>
            update("hero", { backgroundImageUrl: e.target.value || null })
          }
        />
      </FieldGroup>
    </div>
  );
}

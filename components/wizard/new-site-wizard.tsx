"use client";

import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ROOT_DOMAIN } from "@/lib/root-domain";
import type { SiteType } from "@/lib/site-types";
import { normalizeSlug } from "@/lib/slug";
import { siteTypes, templates } from "@/lib/templates";
import { cn } from "@/lib/utils";

export function NewSiteWizard() {
  const router = useRouter();
  const [type, setType] = useState<SiteType | null>(null);
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredTemplates = useMemo(
    () => (type ? templates.filter((template) => template.type === type) : templates),
    [type],
  );

  const normalizedSlug = useMemo(() => normalizeSlug(slug), [slug]);
  const canSubmit = Boolean(
    type && templateId && title.trim().length >= 2 && normalizedSlug.length >= 3 && !isSubmitting,
  );

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(normalizeSlug(value));
    }
  }

  function handleSlugChange(value: string) {
    setSlug(value);
    setSlugTouched(true);
  }

  function handleTypeSelect(value: SiteType) {
    setType(value);
    setTemplateId(null);
  }

  async function handleSubmit() {
    if (!type || !templateId) return;
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          type,
          templateId,
          slug: normalizedSlug,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        setError(payload.error ?? "Не удалось создать сайт");
        return;
      }

      const data = (await response.json()) as { site: { id: string } };
      router.replace(`/sites/${data.site.id}/editor`);
      router.refresh();
    } catch {
      setError("Что-то пошло не так. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-3">
      <Card>
        <CardHeader>
          <CardTitle>1. Тип заведения</CardTitle>
          <CardDescription>Фиксируем тип, чтобы показать релевантные шаблоны.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-2">
          {siteTypes.map((option) => (
            <Button
              key={option.value}
              type="button"
              variant={type === option.value ? "default" : "secondary"}
              className="justify-start"
              onClick={() => handleTypeSelect(option.value)}
            >
              {option.label}
            </Button>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>2. Шаблон</CardTitle>
          <CardDescription>
            {type ? "Выберите дизайн для этого типа." : "Сначала выберите тип заведения."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {filteredTemplates.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Для выбранного типа пока нет шаблона. Скоро добавим.
            </p>
          ) : (
            filteredTemplates.map((template) => {
              const isActive = templateId === template.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  onClick={() => setTemplateId(template.id)}
                  className={cn(
                    "block w-full rounded-xl border p-3 text-left transition-colors",
                    isActive ? "border-primary bg-primary/5" : "hover:bg-muted",
                  )}
                  aria-pressed={isActive}
                >
                  <p className="font-medium">{template.name}</p>
                  <p className="text-sm text-muted-foreground">{template.mood}</p>
                  <div className="mt-3 flex gap-1">
                    {template.colors.map((color) => (
                      <span
                        key={color}
                        className="h-5 w-5 rounded-full border"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>3. Название и slug</CardTitle>
          <CardDescription>После создания откроется редактор draft.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium" htmlFor="wizard-title">
              Название
            </label>
            <Input
              id="wizard-title"
              value={title}
              onChange={(event) => handleTitleChange(event.target.value)}
              placeholder="Кафе Берёза"
              maxLength={120}
            />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="wizard-slug">
              Slug
            </label>
            <Input
              id="wizard-slug"
              value={slug}
              onChange={(event) => handleSlugChange(event.target.value)}
              placeholder="cafe-bereza"
              maxLength={60}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              {normalizedSlug ? `${normalizedSlug}.${ROOT_DOMAIN}` : "латиница, цифры, дефис"}
            </p>
          </div>
          {error ? (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          ) : null}
          <Button
            type="button"
            className="w-full"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {isSubmitting ? "Создаём..." : "Создать draft"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

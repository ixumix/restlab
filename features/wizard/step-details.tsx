"use client";

import { useEffect, useState, useTransition } from "react";
import type { SiteType } from "@prisma/client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { slugify, validateSlug, SLUG_ERROR_MESSAGES } from "@/lib/slug";

type StepDetailsProps = {
  type: SiteType;
  templateId: string;
  rootDomain: string;
  onBack: () => void;
  onCreated: (site: { id: string; slug: string; name: string }) => void;
};

export function StepDetails({
  type,
  templateId,
  rootDomain,
  onBack,
  onCreated,
}: StepDetailsProps) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [slugAvailable, setSlugAvailable] = useState<boolean | null>(null);
  const [slugReason, setSlugReason] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Auto-fill slug from name until user edits it manually.
  useEffect(() => {
    if (!slugEdited) {
      setSlug(slugify(name));
    }
  }, [name, slugEdited]);

  // Debounced availability check.
  useEffect(() => {
    if (!slug) {
      setSlugAvailable(null);
      setSlugReason(null);
      return;
    }
    const validationError = validateSlug(slug);
    if (validationError) {
      setSlugAvailable(false);
      setSlugReason(SLUG_ERROR_MESSAGES[validationError]);
      return;
    }

    setSlugAvailable(null);
    setSlugReason(null);
    const ctrl = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(
          `/api/sites/slug-available?slug=${encodeURIComponent(slug)}`,
          { signal: ctrl.signal }
        );
        if (!res.ok) return;
        const data = (await res.json()) as { available: boolean; reason: string | null };
        setSlugAvailable(data.available);
        setSlugReason(data.reason);
      } catch {
        // aborted — ignore
      }
    }, 400);
    return () => {
      ctrl.abort();
      clearTimeout(timer);
    };
  }, [slug]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Введите название");
      return;
    }
    if (slugAvailable !== true) {
      setError(slugReason ?? "Проверьте поддомен");
      return;
    }

    startTransition(async () => {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), slug, type, templateId }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Не удалось создать сайт");
        return;
      }
      const { site } = (await res.json()) as {
        site: { id: string; slug: string; name: string };
      };
      onCreated(site);
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Шаг 3 из 4</CardTitle>
        <CardDescription>Название и поддомен</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Название заведения</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Кафе Берёза"
              maxLength={120}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">Поддомен</Label>
            <div className="flex items-center gap-2">
              <Input
                id="slug"
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(e.target.value.toLowerCase());
                }}
                placeholder="cafe-bereza"
                required
              />
              <span className="text-sm text-muted-foreground">.{rootDomain}</span>
            </div>
            {slug && slugAvailable === false && slugReason ? (
              <p className="text-xs text-destructive">{slugReason}</p>
            ) : null}
            {slug && slugAvailable === true ? (
              <p className="text-xs text-emerald-600">Поддомен свободен</p>
            ) : null}
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}

          <div className="flex justify-between">
            <Button type="button" variant="ghost" onClick={onBack} disabled={isPending}>
              Назад
            </Button>
            <Button type="submit" disabled={isPending || slugAvailable !== true}>
              {isPending ? "Создание..." : "Создать"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

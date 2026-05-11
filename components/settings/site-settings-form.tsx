"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { normalizeSlug } from "@/lib/slug";
import { siteTypeLabels, type SeoBlockData, type SiteStatus, type SiteType } from "@/lib/site-types";

type SiteSettingsFormProps = {
  siteId: string;
  siteType: SiteType;
  rootDomain: string;
  initialSlug: string;
  initialStatus: SiteStatus;
  initialSeo: SeoBlockData;
  defaults: { title: string; description: string };
};

type Status = { type: "success"; text: string } | { type: "error"; text: string } | null;

export function SiteSettingsForm({
  siteId,
  siteType,
  rootDomain,
  initialSlug,
  initialStatus,
  initialSeo,
  defaults,
}: SiteSettingsFormProps) {
  const router = useRouter();
  const [slug, setSlug] = useState(initialSlug);
  const [status, setStatus] = useState<SiteStatus>(initialStatus);
  const [seo, setSeo] = useState<SeoBlockData>(initialSeo);
  const [feedback, setFeedback] = useState<Status>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isTogglingPublish, setIsTogglingPublish] = useState(false);

  const normalizedSlug = normalizeSlug(slug);

  async function saveSeo() {
    const response = await fetch(`/api/sites/${siteId}/content/seo`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: seo }),
    });
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      throw new Error(payload.error ?? "Не удалось сохранить SEO");
    }
  }

  async function saveSlug() {
    if (normalizedSlug === initialSlug) return;
    const response = await fetch(`/api/sites/${siteId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: normalizedSlug }),
    });
    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      throw new Error(payload.error ?? "Не удалось сохранить slug");
    }
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setIsSaving(true);
    try {
      await saveSlug();
      await saveSeo();
      setFeedback({ type: "success", text: "Настройки сохранены" });
      router.refresh();
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "Не удалось сохранить настройки",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function togglePublish() {
    setFeedback(null);
    setIsTogglingPublish(true);
    try {
      if (status !== "published") {
        await saveSlug();
        await saveSeo();
      }
      const method = status === "published" ? "DELETE" : "POST";
      const response = await fetch(`/api/sites/${siteId}/publish`, { method });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Не удалось изменить статус публикации");
      }
      const next: SiteStatus = status === "published" ? "draft" : "published";
      setStatus(next);
      setFeedback({
        type: "success",
        text: next === "published" ? "Сайт опубликован" : "Сайт снят с публикации",
      });
      router.refresh();
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "Не удалось изменить статус публикации",
      });
    } finally {
      setIsTogglingPublish(false);
    }
  }

  const publicHost = `${normalizedSlug || initialSlug}.${rootDomain}`;
  const slugIsDirty = normalizedSlug !== initialSlug;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle>Настройки сайта</CardTitle>
            <CardDescription>{siteTypeLabels[siteType]}</CardDescription>
          </div>
          <Badge>{status === "published" ? "опубликован" : "черновик"}</Badge>
        </div>
      </CardHeader>
      <CardContent>
        <form className="space-y-5" onSubmit={handleSave}>
          <div>
            <label className="text-sm font-medium" htmlFor="settings-slug">
              Поддомен
            </label>
            <div className="mt-1 flex items-center gap-2">
              <Input
                id="settings-slug"
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                required
                minLength={3}
                maxLength={40}
              />
              <span className="text-sm text-muted-foreground">.{rootDomain}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Будет доступно на <span className="font-mono">{publicHost}</span>
              {slugIsDirty ? " · slug изменится после сохранения" : ""}
            </p>
          </div>

          <div className="grid gap-4">
            <div>
              <label className="text-sm font-medium" htmlFor="settings-seo-title">
                SEO title
              </label>
              <Input
                id="settings-seo-title"
                value={seo.title}
                onChange={(event) => setSeo((prev) => ({ ...prev, title: event.target.value }))}
                placeholder={defaults.title}
                maxLength={120}
              />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="settings-description">
                Description
              </label>
              <Textarea
                id="settings-description"
                value={seo.description}
                onChange={(event) =>
                  setSeo((prev) => ({ ...prev, description: event.target.value }))
                }
                placeholder={defaults.description}
                maxLength={200}
              />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="settings-og">
                OG image URL
              </label>
              <Input
                id="settings-og"
                value={seo.ogImageUrl}
                onChange={(event) =>
                  setSeo((prev) => ({ ...prev, ogImageUrl: event.target.value }))
                }
                placeholder="https://..."
                type="url"
              />
            </div>
          </div>

          {feedback ? (
            <p
              className={
                feedback.type === "success" ? "text-sm text-emerald-600" : "text-sm text-red-600"
              }
            >
              {feedback.text}
            </p>
          ) : null}

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Сохраняем..." : "Сохранить"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={togglePublish}
              disabled={isTogglingPublish}
            >
              {isTogglingPublish
                ? "Обновляем..."
                : status === "published"
                  ? "Снять с публикации"
                  : "Опубликовать"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

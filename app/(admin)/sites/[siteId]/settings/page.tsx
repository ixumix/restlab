import { notFound, redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { auth } from "@/lib/auth";
import { loadOwnedSiteSummary } from "@/lib/sites";
import { siteTypeLabels } from "@/lib/site-types";

export const dynamic = "force-dynamic";

type SettingsPageProps = {
  params: {
    siteId: string;
  };
};

export default async function SettingsPage({ params }: SettingsPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=/sites/${params.siteId}/settings`);
  }

  const site = await loadOwnedSiteSummary(params.siteId, session.user.id);

  if (!site) {
    notFound();
  }

  const heroData = site.contentBlocks[0]?.data as { title?: unknown; subtitle?: unknown } | undefined;
  const heroTitle = typeof heroData?.title === "string" ? heroData.title : site.slug;
  const heroSubtitle = typeof heroData?.subtitle === "string" ? heroData.subtitle : "";

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle>Настройки сайта</CardTitle>
          <CardDescription>
            {siteTypeLabels[site.type]} · {site.status === "published" ? "опубликован" : "черновик"}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium" htmlFor="settings-slug">
              Slug
            </label>
            <Input id="settings-slug" defaultValue={site.slug} />
            <p className="mt-1 text-xs text-muted-foreground">{site.slug}.ourdomain.com</p>
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="settings-seo-title">
              SEO title
            </label>
            <Input id="settings-seo-title" defaultValue={`${heroTitle} — официальный сайт`} />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="settings-description">
              Description
            </label>
            <Input id="settings-description" defaultValue={heroSubtitle} />
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button>Сохранить</Button>
            <Button variant="secondary">Опубликовать</Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Сохранение и публикация подключатся в следующем спринте.
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

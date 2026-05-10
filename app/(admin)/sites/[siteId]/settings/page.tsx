import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { sampleSite } from "@/lib/sample-data";

type SettingsPageProps = {
  params: {
    siteId: string;
  };
};

export default function SettingsPage({ params }: SettingsPageProps) {
  if (params.siteId !== sampleSite.id) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Card>
        <CardHeader>
          <CardTitle>Настройки сайта</CardTitle>
          <CardDescription>Slug, SEO и publish status для MVP.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium">Slug</label>
            <Input defaultValue={sampleSite.slug} />
          </div>
          <div>
            <label className="text-sm font-medium">SEO title</label>
            <Input defaultValue={`${sampleSite.title} — официальный сайт`} />
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <Input defaultValue={sampleSite.hero.subtitle} />
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <Button>Сохранить</Button>
            <Button variant="secondary">Опубликовать</Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}

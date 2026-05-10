import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { dashboardSites } from "@/lib/sample-data";

export default function DashboardPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-muted-foreground">RestLab admin</p>
          <h1 className="text-3xl font-bold tracking-tight">Мои сайты</h1>
        </div>
        <Link href="/sites/new">
          <Button>Новый сайт</Button>
        </Link>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {dashboardSites.map((site) => (
          <Card key={site.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{site.title}</CardTitle>
                  <CardDescription>{site.slug}.ourdomain.com</CardDescription>
                </div>
                <Badge>{site.status}</Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Link href={`/sites/${site.id}/editor`}>
                <Button>Редактор</Button>
              </Link>
              <Link href={`/sites/${site.id}/settings`}>
                <Button variant="secondary">Настройки</Button>
              </Link>
              <Link href={`/s/${site.slug}`}>
                <Button variant="ghost">Открыть</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}

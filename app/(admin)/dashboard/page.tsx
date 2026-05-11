import Link from "next/link";
import { redirect } from "next/navigation";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { publicHost } from "@/lib/root-domain";
import { siteTypeLabels } from "@/lib/site-types";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const sites = await prisma.site.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      type: true,
      status: true,
      updatedAt: true,
      contentBlocks: {
        where: { blockKey: "hero" },
        select: { data: true },
        take: 1,
      },
    },
  });

  const siteCards = sites.map((site) => {
    const heroData = site.contentBlocks[0]?.data as { title?: unknown } | undefined;
    const heroTitle = typeof heroData?.title === "string" ? heroData.title : null;
    return {
      id: site.id,
      slug: site.slug,
      type: site.type,
      status: site.status,
      title: heroTitle ?? site.slug,
    };
  });

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-muted-foreground">{session.user.email}</p>
          <h1 className="text-3xl font-bold tracking-tight">Мои сайты</h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/sites/new">
            <Button>Новый сайт</Button>
          </Link>
          <SignOutButton />
        </div>
      </header>

      {siteCards.length === 0 ? (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Здесь пока пусто</CardTitle>
            <CardDescription>
              Создайте первый сайт за пару минут: тип заведения, шаблон, название и slug.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/sites/new">
              <Button>Создать сайт</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {siteCards.map((site) => (
            <Card key={site.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle>{site.title}</CardTitle>
                    <CardDescription>
                      {publicHost(site.slug)} · {siteTypeLabels[site.type]}
                    </CardDescription>
                  </div>
                  <Badge>{site.status === "published" ? "опубликован" : "черновик"}</Badge>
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
      )}
    </main>
  );
}

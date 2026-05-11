import Link from "next/link";
import { notFound } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { renderTemplate } from "@/features/public-site/render-template";

type EditorPageProps = { params: { siteId: string } };

export default async function EditorPage({ params }: EditorPageProps) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const site = await prisma.site.findFirst({
    where: { id: params.siteId, userId: session.user.id },
    include: {
      contentBlocks: { orderBy: { sortOrder: "asc" } },
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });
  if (!site) notFound();

  return (
    <section className="mx-auto w-full max-w-6xl space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>{site.name}</CardTitle>
            <CardDescription>
              {site.slug}.{env.NEXT_PUBLIC_ROOT_DOMAIN} · {site.status}
            </CardDescription>
          </div>
          <Button asChild variant="outline">
            <Link href="/dashboard">В dashboard</Link>
          </Button>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Полноценный визуальный редактор будет в Sprint 3. Ниже — live preview
            сайта из текущих блоков и шаблона.
          </p>
        </CardContent>
      </Card>

      <div className="overflow-hidden rounded-xl border">
        {renderTemplate(site)}
      </div>
    </section>
  );
}

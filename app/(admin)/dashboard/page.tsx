import Link from "next/link";

import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { SiteCard } from "@/features/sites/site-card";

export default async function DashboardPage() {
  const session = await auth();
  // Route protection is handled by the admin layout; this is a safety net.
  if (!session?.user?.id) {
    return null;
  }

  const sites = await prisma.site.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: { id: true, name: true, slug: true, status: true },
  });

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Мои сайты</h1>
        <Button asChild>
          <Link href="/sites/new">+ Новый сайт</Link>
        </Button>
      </div>

      {sites.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed py-16 text-center">
          <p className="text-muted-foreground">
            У вас пока нет сайтов. Создайте первый за 1–2 минуты.
          </p>
          <Button asChild>
            <Link href="/sites/new">Создать сайт</Link>
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <SiteCard key={site.id} site={site} rootDomain={env.NEXT_PUBLIC_ROOT_DOMAIN} />
          ))}
        </div>
      )}
    </section>
  );
}

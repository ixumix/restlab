import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";

const paramsSchema = z.object({
  siteId: z.string().min(1),
});

type RouteContext = {
  params: {
    siteId: string;
  };
};

export async function POST(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedParams = paramsSchema.safeParse(context.params);
  if (!parsedParams.success) {
    return NextResponse.json({ error: "Некорректный сайт" }, { status: 400 });
  }

  const site = await prisma.site.findFirst({
    where: { id: parsedParams.data.siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true, publishedAt: true },
  });

  if (!site) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  const updated = await prisma.site.update({
    where: { id: site.id },
    data: {
      status: "published",
      publishedAt: site.publishedAt ?? new Date(),
    },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  revalidateSite(updated.slug);

  return NextResponse.json({ site: updated });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedParams = paramsSchema.safeParse(context.params);
  if (!parsedParams.success) {
    return NextResponse.json({ error: "Некорректный сайт" }, { status: 400 });
  }

  const site = await prisma.site.findFirst({
    where: { id: parsedParams.data.siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });

  if (!site) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  const updated = await prisma.site.update({
    where: { id: site.id },
    data: { status: "draft" },
    select: {
      id: true,
      slug: true,
      status: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  revalidateSite(updated.slug);

  return NextResponse.json({ site: updated });
}

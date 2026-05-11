import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";

const paramsSchema = z.object({
  siteId: z.string().min(1),
  blockKey: z.enum([
    "hero",
    "about",
    "menu",
    "gallery",
    "hours_map",
    "contacts",
    "booking",
    "seo",
  ]),
});

const bodySchema = z.object({
  enabled: z.boolean().optional(),
  sortOrder: z.number().int().min(0).max(99).optional(),
  data: z.record(z.unknown()),
});

type RouteContext = {
  params: {
    siteId: string;
    blockKey: string;
  };
};

export async function PUT(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedParams = paramsSchema.safeParse(context.params);
  if (!parsedParams.success) {
    return NextResponse.json({ error: "Некорректный блок" }, { status: 400 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsedBody = bodySchema.safeParse(payload);
  if (!parsedBody.success) {
    const message = parsedBody.error.issues[0]?.message ?? "Некорректные данные";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const { siteId, blockKey } = parsedParams.data;
  const { data, enabled, sortOrder } = parsedBody.data;

  const site = await prisma.site.findFirst({
    where: { id: siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });

  if (!site) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  const jsonData = data as Prisma.InputJsonValue;

  const block = await prisma.siteContent.upsert({
    where: { siteId_blockKey: { siteId: site.id, blockKey } },
    create: {
      siteId: site.id,
      blockKey,
      data: jsonData,
      enabled: enabled ?? true,
      sortOrder: sortOrder ?? 0,
    },
    update: {
      data: jsonData,
      ...(typeof enabled === "boolean" ? { enabled } : {}),
      ...(typeof sortOrder === "number" ? { sortOrder } : {}),
    },
    select: {
      blockKey: true,
      data: true,
      enabled: true,
      sortOrder: true,
      updatedAt: true,
    },
  });

  await prisma.site.update({
    where: { id: site.id },
    data: { updatedAt: new Date() },
    select: { id: true },
  });

  if (site.status === "published") {
    revalidateSite(site.slug);
  }

  return NextResponse.json({ block });
}

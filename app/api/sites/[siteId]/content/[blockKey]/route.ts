import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";

const BLOCK_KEYS = [
  "hero",
  "about",
  "menu",
  "gallery",
  "hours_map",
  "contacts",
  "booking",
  "seo",
] as const;

const bodySchema = z.object({
  enabled: z.boolean().optional(),
  sortOrder: z.number().int().min(0).optional(),
  data: z.record(z.unknown()),
});

type RouteContext = {
  params: { siteId: string; blockKey: string };
};

export async function PUT(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { siteId, blockKey } = context.params;
  if (!BLOCK_KEYS.includes(blockKey as (typeof BLOCK_KEYS)[number])) {
    return NextResponse.json({ error: "Unknown block" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const site = await prisma.site.findFirst({
    where: { id: siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });
  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  const block = await prisma.siteContent.upsert({
    where: {
      siteId_blockKey: {
        siteId: site.id,
        blockKey: blockKey as (typeof BLOCK_KEYS)[number],
      },
    },
    create: {
      siteId: site.id,
      blockKey: blockKey as (typeof BLOCK_KEYS)[number],
      enabled: parsed.data.enabled ?? true,
      sortOrder: parsed.data.sortOrder ?? 0,
      data: parsed.data.data as unknown as object,
    },
    update: {
      ...(parsed.data.enabled !== undefined ? { enabled: parsed.data.enabled } : {}),
      ...(parsed.data.sortOrder !== undefined ? { sortOrder: parsed.data.sortOrder } : {}),
      data: parsed.data.data as unknown as object,
    },
  });

  if (site.status === "published") {
    await revalidateSite(site.slug);
  }

  return NextResponse.json({ block });
}

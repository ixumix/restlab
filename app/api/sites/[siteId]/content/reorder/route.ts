import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";

const bodySchema = z.object({
  order: z
    .array(
      z.object({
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
        sortOrder: z.number().int().min(0),
        enabled: z.boolean().optional(),
      })
    )
    .min(1),
});

type RouteContext = { params: { siteId: string } };

export async function PATCH(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
    where: { id: context.params.siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });
  if (!site) {
    return NextResponse.json({ error: "Site not found" }, { status: 404 });
  }

  // Run all reorder updates in a single transaction so ordering stays
  // consistent even if one write fails.
  await prisma.$transaction(
    parsed.data.order.map((o) =>
      prisma.siteContent.updateMany({
        where: { siteId: site.id, blockKey: o.blockKey },
        data: {
          sortOrder: o.sortOrder,
          ...(o.enabled !== undefined ? { enabled: o.enabled } : {}),
        },
      })
    )
  );

  if (site.status === "published") {
    await revalidateSite(site.slug);
  }

  return NextResponse.json({ ok: true });
}

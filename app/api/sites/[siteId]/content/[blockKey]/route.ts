import { NextResponse } from "next/server";
import { z } from "zod";

import { revalidateSite } from "@/lib/revalidate-site";

const paramsSchema = z.object({
  siteId: z.string().min(1),
  blockKey: z.enum(["hero", "about", "menu", "gallery", "hours_map", "contacts", "booking", "seo"])
});

const bodySchema = z.object({
  enabled: z.boolean(),
  sortOrder: z.number().int().min(0),
  data: z.record(z.unknown()),
  slug: z.string().optional(),
  status: z.enum(["draft", "published"]).default("draft")
});

type RouteContext = {
  params: {
    siteId: string;
    blockKey: string;
  };
};

export async function PUT(request: Request, context: RouteContext) {
  const params = paramsSchema.parse(context.params);
  const body = bodySchema.parse(await request.json());

  if (body.status === "published" && body.slug) {
    revalidateSite(body.slug);
  }

  return NextResponse.json({
    block: {
      siteId: params.siteId,
      blockKey: params.blockKey,
      enabled: body.enabled,
      sortOrder: body.sortOrder,
      data: body.data
    }
  });
}

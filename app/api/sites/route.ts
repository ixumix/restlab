import { NextResponse } from "next/server";
import { z } from "zod";

import { dashboardSites } from "@/lib/sample-data";
import { normalizeSlug } from "@/lib/slug";

const createSiteSchema = z.object({
  title: z.string().min(2),
  type: z.enum(["restaurant", "cafe", "bar", "coffee_shop", "pizzeria", "bakery"]),
  templateId: z.string().min(1),
  slug: z.string().min(3).transform(normalizeSlug)
});

export function GET() {
  return NextResponse.json({ sites: dashboardSites });
}

export async function POST(request: Request) {
  const body = createSiteSchema.parse(await request.json());

  return NextResponse.json(
    {
      site: {
        id: `site_${body.slug}`,
        status: "draft",
        ...body
      }
    },
    { status: 201 }
  );
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateSlug, SLUG_ERROR_MESSAGES } from "@/lib/slug";
import { getTemplate } from "@/features/templates/registry";

const createSiteSchema = z.object({
  name: z.string().trim().min(1).max(120),
  slug: z.string(),
  type: z.enum([
    "restaurant",
    "cafe",
    "bar",
    "coffee_shop",
    "pizzeria",
    "bakery",
  ]),
  templateId: z.string().min(1),
});

export async function POST(request: Request) {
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

  const parsed = createSiteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  const { name, slug, type, templateId } = parsed.data;

  const slugError = validateSlug(slug);
  if (slugError) {
    return NextResponse.json(
      { error: SLUG_ERROR_MESSAGES[slugError], fieldErrors: { slug: [SLUG_ERROR_MESSAGES[slugError]] } },
      { status: 400 }
    );
  }

  const template = getTemplate(templateId);
  if (!template || !template.supportedTypes.includes(type)) {
    return NextResponse.json(
      { error: "Шаблон не поддерживает выбранный тип заведения" },
      { status: 400 }
    );
  }

  const existing = await prisma.site.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json(
      { error: "Поддомен уже занят", fieldErrors: { slug: ["Поддомен уже занят"] } },
      { status: 409 }
    );
  }

  const site = await prisma.site.create({
    data: {
      userId: session.user.id,
      name,
      slug,
      type,
      templateId: template.id,
      theme: template.theme as unknown as object,
      contentBlocks: {
        create: template.defaultBlocks.map((b) => ({
          blockKey: b.blockKey,
          enabled: b.enabled,
          sortOrder: b.sortOrder,
          data: b.data as unknown as object,
        })),
      },
    },
    select: { id: true, slug: true, name: true, type: true, templateId: true },
  });

  return NextResponse.json({ site }, { status: 201 });
}

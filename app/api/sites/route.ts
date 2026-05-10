import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizeSlug } from "@/lib/slug";
import { templates } from "@/lib/templates";

const createSiteSchema = z.object({
  title: z.string().trim().min(2, "Название должно быть длиннее 2 символов").max(120),
  type: z.enum(["restaurant", "cafe", "bar", "coffee_shop", "pizzeria", "bakery"]),
  templateId: z.string().min(1),
  slug: z
    .string()
    .min(3, "Slug должен быть длиннее 3 символов")
    .max(60)
    .transform(normalizeSlug)
    .refine((value) => /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(value), {
      message: "Slug может содержать только латинские буквы, цифры и дефис",
    }),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sites = await prisma.site.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      slug: true,
      type: true,
      status: true,
      templateId: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ sites });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createSiteSchema.safeParse(payload);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Некорректные данные";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const { title, type, templateId, slug } = parsed.data;

  const template = templates.find((entry) => entry.id === templateId);
  if (!template) {
    return NextResponse.json({ error: "Шаблон не найден" }, { status: 400 });
  }

  if (template.type !== type) {
    return NextResponse.json(
      { error: "Шаблон не подходит для выбранного типа заведения" },
      { status: 400 },
    );
  }

  try {
    const site = await prisma.site.create({
      data: {
        userId: session.user.id,
        slug,
        type,
        templateId,
        contentBlocks: {
          create: [
            {
              blockKey: "hero",
              sortOrder: 0,
              data: {
                title,
                subtitle: "",
                ctaLabel: "Забронировать стол",
              },
            },
          ],
        },
      },
      select: {
        id: true,
        slug: true,
        type: true,
        status: true,
      },
    });

    return NextResponse.json({ site }, { status: 201 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json(
        { error: "Такой slug уже занят. Попробуйте другой." },
        { status: 409 },
      );
    }
    throw error;
  }
}

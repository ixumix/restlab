import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidateSite } from "@/lib/revalidate-site";
import { normalizeSlug } from "@/lib/slug";

const paramsSchema = z.object({
  siteId: z.string().min(1),
});

const patchSchema = z.object({
  slug: z
    .string()
    .min(3, "Slug должен быть длиннее 3 символов")
    .max(60)
    .transform(normalizeSlug)
    .refine((value) => /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/.test(value), {
      message: "Slug может содержать только латинские буквы, цифры и дефис",
    })
    .optional(),
});

type RouteContext = {
  params: {
    siteId: string;
  };
};

export async function GET(_request: Request, context: RouteContext) {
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
    select: {
      id: true,
      slug: true,
      type: true,
      templateId: true,
      status: true,
      publishedAt: true,
      updatedAt: true,
    },
  });

  if (!site) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  return NextResponse.json({ site });
}

export async function PATCH(request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedParams = paramsSchema.safeParse(context.params);
  if (!parsedParams.success) {
    return NextResponse.json({ error: "Некорректный сайт" }, { status: 400 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsedBody = patchSchema.safeParse(payload);
  if (!parsedBody.success) {
    const message = parsedBody.error.issues[0]?.message ?? "Некорректные данные";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const { siteId } = parsedParams.data;

  const existing = await prisma.site.findFirst({
    where: { id: siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });

  if (!existing) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  const updateData: Prisma.SiteUpdateInput = {};
  if (parsedBody.data.slug && parsedBody.data.slug !== existing.slug) {
    updateData.slug = parsedBody.data.slug;
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json({ site: existing });
  }

  try {
    const updated = await prisma.site.update({
      where: { id: existing.id },
      data: updateData,
      select: {
        id: true,
        slug: true,
        status: true,
        updatedAt: true,
      },
    });

    if (existing.status === "published") {
      if (typeof updateData.slug === "string" && updateData.slug !== existing.slug) {
        revalidateSite(existing.slug);
      }
      revalidateSite(updated.slug);
    }

    return NextResponse.json({ site: updated });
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

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsedParams = paramsSchema.safeParse(context.params);
  if (!parsedParams.success) {
    return NextResponse.json({ error: "Некорректный сайт" }, { status: 400 });
  }

  const existing = await prisma.site.findFirst({
    where: { id: parsedParams.data.siteId, userId: session.user.id },
    select: { id: true, slug: true, status: true },
  });

  if (!existing) {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  await prisma.site.delete({ where: { id: existing.id } });

  if (existing.status === "published") {
    revalidateSite(existing.slug);
  }

  return NextResponse.json({ ok: true });
}

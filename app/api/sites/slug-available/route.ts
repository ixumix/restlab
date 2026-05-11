import { NextResponse } from "next/server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { validateSlug, SLUG_ERROR_MESSAGES } from "@/lib/slug";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const slug = (searchParams.get("slug") ?? "").toLowerCase();

  const validationError = validateSlug(slug);
  if (validationError) {
    return NextResponse.json({
      available: false,
      reason: SLUG_ERROR_MESSAGES[validationError],
    });
  }

  const existing = await prisma.site.findUnique({
    where: { slug },
    select: { id: true },
  });

  return NextResponse.json({
    available: !existing,
    reason: existing ? "Поддомен уже занят" : null,
  });
}

import { NextResponse } from "next/server";
import { z } from "zod";

import { prisma } from "@/lib/prisma";

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Укажите имя"),
  phone: z.string().trim().min(6, "Укажите телефон"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Дата в формате YYYY-MM-DD"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Время в формате HH:MM"),
  guests: z.coerce.number().int().min(1).max(20),
  note: z.string().max(500).optional(),
});

type RouteContext = {
  params: {
    slug: string;
  };
};

export async function POST(request: Request, context: RouteContext) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Некорректные данные";
    return NextResponse.json({ error: message }, { status: 400 });
  }

  const { name, phone, date, time, guests, note } = parsed.data;

  const site = await prisma.site.findUnique({
    where: { slug: context.params.slug },
    select: { id: true, status: true },
  });

  if (!site || site.status !== "published") {
    return NextResponse.json({ error: "Сайт не найден" }, { status: 404 });
  }

  const combined = new Date(`${date}T${time}:00`);
  if (Number.isNaN(combined.getTime())) {
    return NextResponse.json({ error: "Некорректные дата или время" }, { status: 400 });
  }

  const booking = await prisma.booking.create({
    data: {
      siteId: site.id,
      name,
      phone,
      date: combined,
      guests,
      note: note?.length ? note : null,
    },
    select: {
      id: true,
      status: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ booking }, { status: 201 });
}

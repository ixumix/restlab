import { NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  date: z.string().min(1),
  time: z.string().min(1),
  guests: z.number().int().min(1).max(20),
  note: z.string().max(500).optional()
});

type RouteContext = {
  params: {
    slug: string;
  };
};

export async function POST(request: Request, context: RouteContext) {
  const body = bookingSchema.parse(await request.json());

  return NextResponse.json(
    {
      booking: {
        id: `booking_${Date.now()}`,
        siteSlug: context.params.slug,
        status: "new",
        ...body
      }
    },
    { status: 201 }
  );
}

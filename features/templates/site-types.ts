import type { SiteType } from "@prisma/client";

export const SITE_TYPES: { id: SiteType; label: string; emoji: string }[] = [
  { id: "restaurant", label: "Ресторан", emoji: "🍽" },
  { id: "cafe", label: "Кафе", emoji: "☕" },
  { id: "bar", label: "Бар", emoji: "🍸" },
  { id: "coffee_shop", label: "Кофейня", emoji: "☕" },
  { id: "pizzeria", label: "Пиццерия", emoji: "🍕" },
  { id: "bakery", label: "Пекарня", emoji: "🥐" },
];

export const SITE_TYPE_LABELS: Record<SiteType, string> = SITE_TYPES.reduce(
  (acc, t) => ({ ...acc, [t.id]: t.label }),
  {} as Record<SiteType, string>
);

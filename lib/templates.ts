import type { SiteType } from "@/lib/site-types";

export type TemplateMeta = {
  id: string;
  name: string;
  type: SiteType;
  mood: string;
  colors: string[];
  fontPair: string;
};

export const templates: TemplateMeta[] = [
  {
    id: "restaurant-modern-bistro",
    name: "Modern Bistro",
    type: "restaurant",
    mood: "Минимализм, premium, много воздуха",
    colors: ["#F7F1E8", "#2A211B", "#9E6F45"],
    fontPair: "Playfair Display + Inter"
  },
  {
    id: "bar-loft-neon",
    name: "Loft Neon",
    type: "bar",
    mood: "Индустриальный лофт, тёмный фон, neon CTA",
    colors: ["#101010", "#F5EFE7", "#E5484D"],
    fontPair: "Oswald + Inter"
  },
  {
    id: "coffee-cozy-01",
    name: "Cozy Coffee",
    type: "coffee_shop",
    mood: "Уют, свет, натуральные материалы",
    colors: ["#FBF6EF", "#3B2F2A", "#C08457"],
    fontPair: "Fraunces + Nunito Sans"
  }
];

export const siteTypes: Array<{ value: SiteType; label: string }> = [
  { value: "restaurant", label: "Ресторан" },
  { value: "cafe", label: "Кафе" },
  { value: "bar", label: "Бар" },
  { value: "coffee_shop", label: "Кофейня" },
  { value: "pizzeria", label: "Пиццерия" },
  { value: "bakery", label: "Пекарня" }
];

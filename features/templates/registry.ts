import type { SiteType } from "@prisma/client";

import type { Template } from "./types";

// Template registry for MVP.
// Each template declares which site types it supports and seeds default block
// content so that wizard output is immediately previewable.
const BASE_BLOCKS = (name: string, tagline: string) => [
  {
    blockKey: "hero" as const,
    enabled: true,
    sortOrder: 0,
    data: {
      title: name,
      subtitle: tagline,
      ctaText: "Забронировать стол",
      ctaHref: "#booking",
      backgroundImageUrl: null,
    },
  },
  {
    blockKey: "about" as const,
    enabled: true,
    sortOrder: 1,
    data: {
      heading: "О нас",
      text: "Расскажите гостям о концепции заведения, команде и фирменных блюдах.",
      imageUrl: null,
    },
  },
  {
    blockKey: "menu" as const,
    enabled: true,
    sortOrder: 2,
    data: { heading: "Меню" },
  },
  {
    blockKey: "gallery" as const,
    enabled: true,
    sortOrder: 3,
    data: { heading: "Галерея", images: [] as string[] },
  },
  {
    blockKey: "hours_map" as const,
    enabled: true,
    sortOrder: 4,
    data: {
      heading: "Где мы",
      address: "",
      hours: "Пн–Вс: 10:00–22:00",
      mapEmbedUrl: "",
    },
  },
  {
    blockKey: "contacts" as const,
    enabled: true,
    sortOrder: 5,
    data: {
      heading: "Контакты",
      phone: "",
      email: "",
      socials: { instagram: "", telegram: "", vk: "" },
    },
  },
  {
    blockKey: "booking" as const,
    enabled: true,
    sortOrder: 6,
    data: { heading: "Забронировать стол", successText: "Спасибо! Мы свяжемся с вами." },
  },
  {
    blockKey: "seo" as const,
    enabled: true,
    sortOrder: 7,
    data: { title: name, description: tagline, ogImageUrl: null },
  },
];

export const TEMPLATES: Template[] = [
  {
    id: "modern-bistro",
    name: "Modern Bistro",
    description: "Премиальный минимализм для ресторанов и бистро.",
    supportedTypes: ["restaurant", "cafe", "pizzeria"],
    theme: {
      colors: { background: "#F7F1E8", foreground: "#2A211B", accent: "#9E6F45" },
      fonts: { heading: "Playfair Display", body: "Inter" },
    },
    defaultBlocks: BASE_BLOCKS("Modern Bistro", "Авторская кухня рядом с домом"),
  },
  {
    id: "cozy-coffee",
    name: "Cozy Coffee",
    description: "Уютная типографика для кофеен, пекарен и завтраков.",
    supportedTypes: ["coffee_shop", "bakery", "cafe"],
    theme: {
      colors: { background: "#FBF6EF", foreground: "#3B2F2A", accent: "#C08457" },
      fonts: { heading: "Fraunces", body: "Nunito Sans" },
    },
    defaultBlocks: BASE_BLOCKS("Cozy Coffee", "Свежий кофе и домашняя выпечка"),
  },
  {
    id: "loft-neon",
    name: "Loft Neon",
    description: "Тёмный лофт и контрастные CTA для баров и пабов.",
    supportedTypes: ["bar", "restaurant"],
    theme: {
      colors: { background: "#101010", foreground: "#F5EFE7", accent: "#E5484D" },
      fonts: { heading: "Oswald", body: "Inter" },
    },
    defaultBlocks: BASE_BLOCKS("Loft Neon", "Место с характером и крафтовой картой"),
  },
];

export function getTemplate(templateId: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === templateId);
}

export function listTemplatesFor(type: SiteType): Template[] {
  return TEMPLATES.filter((t) => t.supportedTypes.includes(type));
}

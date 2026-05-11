import type { BlockKey } from "@prisma/client";

// Single source of truth for localized block names shown in the editor UI.
export const BLOCK_LABELS: Record<BlockKey, string> = {
  hero: "Hero",
  about: "О заведении",
  menu: "Меню",
  gallery: "Галерея",
  hours_map: "Адрес и часы",
  contacts: "Контакты",
  booking: "Бронь",
  seo: "SEO",
};

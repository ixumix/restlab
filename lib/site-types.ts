export type SiteType = "restaurant" | "cafe" | "bar" | "coffee_shop" | "pizzeria" | "bakery";
export type SiteStatus = "draft" | "published";
export type BlockKey =
  | "hero"
  | "about"
  | "menu"
  | "gallery"
  | "hours_map"
  | "contacts"
  | "booking"
  | "seo";

export const blockLabels: Record<BlockKey, string> = {
  hero: "Hero",
  about: "О заведении",
  menu: "Меню",
  gallery: "Галерея",
  hours_map: "Часы и адрес",
  contacts: "Контакты",
  booking: "Бронь",
  seo: "SEO",
};

export const siteTypeLabels: Record<SiteType, string> = {
  restaurant: "Ресторан",
  cafe: "Кафе",
  bar: "Бар",
  coffee_shop: "Кофейня",
  pizzeria: "Пиццерия",
  bakery: "Пекарня",
};

export type MenuItemView = {
  id: string;
  title: string;
  description: string | null;
  price: string;
  imageUrl: string | null;
  tags: string[];
};

export type MenuCategoryView = {
  id: string;
  title: string;
  items: MenuItemView[];
};

export type HeroBlockData = {
  title: string;
  subtitle: string;
  ctaLabel: string;
};

export type AboutBlockData = {
  title: string;
  text: string;
};

export type ContactsBlockData = {
  phone: string;
  address: string;
  instagram: string;
  telegram: string;
  whatsapp: string;
};

export type HoursMapBlockData = {
  lines: string[];
  mapEmbedUrl: string;
};

export type SeoBlockData = {
  title: string;
  description: string;
  ogImageUrl: string;
};

export type BookingBlockData = {
  enabled: boolean;
  successMessage: string;
};

export type PublicSiteView = {
  id: string;
  slug: string;
  title: string;
  type: SiteType;
  status: SiteStatus;
  templateId: string;
  hero: HeroBlockData;
  about: AboutBlockData;
  menu: MenuCategoryView[];
  contacts: ContactsBlockData;
  hoursMap: HoursMapBlockData;
  seo: SeoBlockData;
  booking: BookingBlockData;
};

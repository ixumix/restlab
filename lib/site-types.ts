export type SiteType = "restaurant" | "cafe" | "bar" | "coffee_shop" | "pizzeria" | "bakery";
export type SiteStatus = "draft" | "published";
export type BlockKey = "hero" | "about" | "menu" | "gallery" | "hours_map" | "contacts" | "booking";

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

export type PublicSiteView = {
  id: string;
  slug: string;
  title: string;
  type: SiteType;
  status: SiteStatus;
  templateId: string;
  hero: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  about: {
    title: string;
    text: string;
  };
  menu: MenuCategoryView[];
  contacts: {
    phone: string;
    address: string;
    instagram?: string;
    telegram?: string;
    whatsapp?: string;
  };
  hours: string[];
};

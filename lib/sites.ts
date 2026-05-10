import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type {
  MenuCategoryView,
  PublicSiteView,
  SiteStatus,
  SiteType,
} from "@/lib/site-types";

type JsonRecord = Record<string, unknown>;

function asJsonRecord(value: Prisma.JsonValue | undefined | null): JsonRecord {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as JsonRecord;
  }
  return {};
}

function pickString(record: JsonRecord, key: string, fallback = ""): string {
  const value = record[key];
  return typeof value === "string" ? value : fallback;
}

function pickOptionalString(record: JsonRecord, key: string): string | undefined {
  const value = record[key];
  return typeof value === "string" && value.length > 0 ? value : undefined;
}

function pickStringArray(record: JsonRecord, key: string): string[] {
  const value = record[key];
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((entry): entry is string => typeof entry === "string");
}

const defaultHero = {
  title: "Название заведения",
  subtitle: "Короткий слоган: какие гости, какая кухня, чем мы отличаемся.",
  ctaLabel: "Забронировать стол",
};

const defaultAbout = {
  title: "Несколько слов о нас",
  text: "Расскажите гостям, чем уникально ваше заведение, какая атмосфера и кухня.",
};

const defaultContacts = {
  phone: "",
  address: "",
};

const defaultHours: string[] = ["Пн–Вс 09:00–22:00"];

function buildSiteView(input: {
  id: string;
  slug: string;
  type: SiteType;
  status: SiteStatus;
  templateId: string;
  contentBlocks: Array<{ blockKey: string; data: Prisma.JsonValue }>;
  menuCategories: Array<{
    id: string;
    title: string;
    items: Array<{
      id: string;
      title: string;
      description: string | null;
      price: Prisma.Decimal;
      imageUrl: string | null;
      tags: string[];
    }>;
  }>;
}): PublicSiteView {
  const blocks = new Map<string, JsonRecord>();
  for (const block of input.contentBlocks) {
    blocks.set(block.blockKey, asJsonRecord(block.data));
  }

  const heroData = blocks.get("hero") ?? {};
  const aboutData = blocks.get("about") ?? {};
  const contactsData = blocks.get("contacts") ?? {};
  const hoursData = blocks.get("hours_map") ?? {};

  const heroTitle = pickString(heroData, "title", defaultHero.title);

  const menu: MenuCategoryView[] = input.menuCategories.map((category) => ({
    id: category.id,
    title: category.title,
    items: category.items.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price.toString(),
      imageUrl: item.imageUrl,
      tags: item.tags,
    })),
  }));

  return {
    id: input.id,
    slug: input.slug,
    title: heroTitle,
    type: input.type,
    status: input.status,
    templateId: input.templateId,
    hero: {
      title: heroTitle,
      subtitle: pickString(heroData, "subtitle", defaultHero.subtitle),
      ctaLabel: pickString(heroData, "ctaLabel", defaultHero.ctaLabel),
    },
    about: {
      title: pickString(aboutData, "title", defaultAbout.title),
      text: pickString(aboutData, "text", defaultAbout.text),
    },
    menu,
    contacts: {
      phone: pickString(contactsData, "phone", defaultContacts.phone),
      address: pickString(contactsData, "address", defaultContacts.address),
      instagram: pickOptionalString(contactsData, "instagram"),
      telegram: pickOptionalString(contactsData, "telegram"),
      whatsapp: pickOptionalString(contactsData, "whatsapp"),
    },
    hours: (() => {
      const list = pickStringArray(hoursData, "lines");
      return list.length > 0 ? list : defaultHours;
    })(),
  };
}

export async function loadEditorSite(siteId: string, userId: string): Promise<PublicSiteView | null> {
  const site = await prisma.site.findFirst({
    where: { id: siteId, userId },
    include: {
      contentBlocks: true,
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });

  if (!site) {
    return null;
  }

  return buildSiteView(site);
}

export async function loadOwnedSiteSummary(siteId: string, userId: string) {
  return prisma.site.findFirst({
    where: { id: siteId, userId },
    select: {
      id: true,
      slug: true,
      type: true,
      status: true,
      templateId: true,
      updatedAt: true,
      contentBlocks: {
        where: { blockKey: "hero" },
        select: { data: true },
        take: 1,
      },
    },
  });
}

export async function loadPublicSite(slug: string): Promise<PublicSiteView | null> {
  const site = await prisma.site.findUnique({
    where: { slug },
    include: {
      contentBlocks: true,
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });

  if (!site || site.status !== "published") {
    return null;
  }

  return buildSiteView(site);
}

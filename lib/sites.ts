import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";
import type {
  AboutBlockData,
  BookingBlockData,
  ContactsBlockData,
  HeroBlockData,
  HoursMapBlockData,
  MenuCategoryView,
  PublicSiteView,
  SeoBlockData,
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

function pickBoolean(record: JsonRecord, key: string, fallback: boolean): boolean {
  const value = record[key];
  return typeof value === "boolean" ? value : fallback;
}

function pickStringArray(record: JsonRecord, key: string): string[] {
  const value = record[key];
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((entry): entry is string => typeof entry === "string");
}

const defaultHero: HeroBlockData = {
  title: "Название заведения",
  subtitle: "Короткий слоган: какие гости, какая кухня, чем мы отличаемся.",
  ctaLabel: "Забронировать стол",
};

const defaultAbout: AboutBlockData = {
  title: "Несколько слов о нас",
  text: "Расскажите гостям, чем уникально ваше заведение, какая атмосфера и кухня.",
};

const defaultContacts: ContactsBlockData = {
  phone: "",
  address: "",
  instagram: "",
  telegram: "",
  whatsapp: "",
};

const defaultHoursMap: HoursMapBlockData = {
  lines: ["Пн–Вс 09:00–22:00"],
  mapEmbedUrl: "",
};

const defaultSeo: SeoBlockData = {
  title: "",
  description: "",
  ogImageUrl: "",
};

const defaultBooking: BookingBlockData = {
  enabled: true,
  successMessage: "Спасибо! Мы свяжемся с вами в ближайшее время.",
};

function buildHero(record: JsonRecord): HeroBlockData {
  return {
    title: pickString(record, "title", defaultHero.title),
    subtitle: pickString(record, "subtitle", defaultHero.subtitle),
    ctaLabel: pickString(record, "ctaLabel", defaultHero.ctaLabel),
  };
}

function buildAbout(record: JsonRecord): AboutBlockData {
  return {
    title: pickString(record, "title", defaultAbout.title),
    text: pickString(record, "text", defaultAbout.text),
  };
}

function buildContacts(record: JsonRecord): ContactsBlockData {
  return {
    phone: pickString(record, "phone", defaultContacts.phone),
    address: pickString(record, "address", defaultContacts.address),
    instagram: pickString(record, "instagram", defaultContacts.instagram),
    telegram: pickString(record, "telegram", defaultContacts.telegram),
    whatsapp: pickString(record, "whatsapp", defaultContacts.whatsapp),
  };
}

function buildHoursMap(record: JsonRecord): HoursMapBlockData {
  const lines = pickStringArray(record, "lines");
  return {
    lines: lines.length > 0 ? lines : [...defaultHoursMap.lines],
    mapEmbedUrl: pickString(record, "mapEmbedUrl", defaultHoursMap.mapEmbedUrl),
  };
}

function buildSeo(record: JsonRecord): SeoBlockData {
  return {
    title: pickString(record, "title", defaultSeo.title),
    description: pickString(record, "description", defaultSeo.description),
    ogImageUrl: pickString(record, "ogImageUrl", defaultSeo.ogImageUrl),
  };
}

function buildBooking(record: JsonRecord): BookingBlockData {
  return {
    enabled: pickBoolean(record, "enabled", defaultBooking.enabled),
    successMessage: pickString(record, "successMessage", defaultBooking.successMessage),
  };
}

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

  const hero = buildHero(blocks.get("hero") ?? {});
  const about = buildAbout(blocks.get("about") ?? {});
  const contacts = buildContacts(blocks.get("contacts") ?? {});
  const hoursMap = buildHoursMap(blocks.get("hours_map") ?? {});
  const seo = buildSeo(blocks.get("seo") ?? {});
  const booking = buildBooking(blocks.get("booking") ?? {});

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
    title: hero.title,
    type: input.type,
    status: input.status,
    templateId: input.templateId,
    hero,
    about,
    menu,
    contacts,
    hoursMap,
    seo,
    booking,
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

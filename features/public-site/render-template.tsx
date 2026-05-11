import type { Prisma } from "@prisma/client";

import { getTemplate } from "@/features/templates/registry";

import { HeroBlock } from "./blocks/hero-block";
import { AboutBlock } from "./blocks/about-block";
import { MenuBlock } from "./blocks/menu-block";
import { GalleryBlock } from "./blocks/gallery-block";
import { HoursMapBlock } from "./blocks/hours-map-block";
import { ContactsBlock } from "./blocks/contacts-block";
import { BookingBlock } from "./blocks/booking-block";

type FullSite = Prisma.SiteGetPayload<{
  include: {
    contentBlocks: true;
    menuCategories: { include: { items: true } };
  };
}>;

export function renderTemplate(site: FullSite) {
  const template = getTemplate(site.templateId);
  const theme = (template?.theme ?? {
    colors: { background: "#ffffff", foreground: "#111111", accent: "#9E6F45" },
    fonts: { heading: "Inter", body: "Inter" },
  }) as NonNullable<ReturnType<typeof getTemplate>>["theme"];

  const blocks = [...site.contentBlocks].sort((a, b) => a.sortOrder - b.sortOrder);

  const menuCategories = site.menuCategories.map((c) => ({
    id: c.id,
    title: c.title,
    items: c.items.map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      price: item.price.toString(),
      imageUrl: item.imageUrl,
      tags: item.tags,
    })),
  }));

  return (
    <div
      style={{
        backgroundColor: theme.colors.background,
        color: theme.colors.foreground,
        // CSS vars exposed for block components to consume.
        ["--accent" as string]: theme.colors.accent,
      }}
    >
      {blocks.map((block) => {
        if (!block.enabled) return null;
        const data = block.data as Record<string, unknown>;
        switch (block.blockKey) {
          case "hero":
            return <HeroBlock key={block.id} data={data} />;
          case "about":
            return <AboutBlock key={block.id} data={data} />;
          case "menu":
            return (
              <MenuBlock
                key={block.id}
                heading={(data.heading as string) || "Меню"}
                categories={menuCategories}
              />
            );
          case "gallery":
            return <GalleryBlock key={block.id} data={data} />;
          case "hours_map":
            return <HoursMapBlock key={block.id} data={data} />;
          case "contacts":
            return <ContactsBlock key={block.id} data={data} />;
          case "booking":
            return <BookingBlock key={block.id} data={data} siteSlug={site.slug} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

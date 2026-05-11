"use client";

import { useEditorStore } from "./store";
import { BLOCK_LABELS } from "./block-labels";

import { HeroForm } from "./properties/hero-form";
import { AboutForm } from "./properties/about-form";
import { MenuForm } from "./properties/menu-form";
import { GalleryForm } from "./properties/gallery-form";
import { HoursMapForm } from "./properties/hours-map-form";
import { ContactsForm } from "./properties/contacts-form";
import { BookingForm } from "./properties/booking-form";
import { SeoForm } from "./properties/seo-form";

export function PropertiesPanel() {
  const selectedKey = useEditorStore((s) => s.selectedBlockKey);
  const block = useEditorStore((s) =>
    selectedKey ? s.blocks.find((b) => b.blockKey === selectedKey) : null
  );

  if (!block) {
    return (
      <aside className="w-full border-l bg-background p-4 text-sm text-muted-foreground sm:w-80">
        Выберите блок слева, чтобы редактировать его свойства.
      </aside>
    );
  }

  return (
    <aside className="w-full overflow-y-auto border-l bg-background p-4 sm:w-80">
      <h2 className="mb-4 text-sm font-semibold">{BLOCK_LABELS[block.blockKey]}</h2>
      {block.blockKey === "hero" ? <HeroForm data={block.data} /> : null}
      {block.blockKey === "about" ? <AboutForm data={block.data} /> : null}
      {block.blockKey === "menu" ? <MenuForm data={block.data} /> : null}
      {block.blockKey === "gallery" ? <GalleryForm data={block.data} /> : null}
      {block.blockKey === "hours_map" ? <HoursMapForm data={block.data} /> : null}
      {block.blockKey === "contacts" ? <ContactsForm data={block.data} /> : null}
      {block.blockKey === "booking" ? <BookingForm data={block.data} /> : null}
      {block.blockKey === "seo" ? <SeoForm data={block.data} /> : null}
    </aside>
  );
}

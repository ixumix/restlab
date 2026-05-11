"use client";

import type { Prisma } from "@prisma/client";

import { cn } from "@/lib/utils";
import { renderTemplate } from "@/features/public-site/render-template";

import { useEditorStore } from "./store";

type FullSite = Prisma.SiteGetPayload<{
  include: {
    contentBlocks: true;
    menuCategories: { include: { items: true } };
  };
}>;

type PreviewPaneProps = {
  site: FullSite;
};

export function PreviewPane({ site }: PreviewPaneProps) {
  const blocks = useEditorStore((s) => s.blocks);
  const preview = useEditorStore((s) => s.preview);

  // Merge live editor state back into the server-provided site so renderTemplate
  // can stay shared with the public renderer.
  const previewSite: FullSite = {
    ...site,
    contentBlocks: blocks.map((b) => ({
      id: b.id,
      siteId: site.id,
      blockKey: b.blockKey,
      data: b.data as unknown as Prisma.JsonValue,
      sortOrder: b.sortOrder,
      enabled: b.enabled,
      createdAt: new Date(),
      updatedAt: new Date(),
    })),
  };

  return (
    <div className="flex-1 overflow-y-auto bg-muted/30 p-4">
      <div
        className={cn(
          "mx-auto overflow-hidden rounded-xl border bg-background shadow-sm transition-all",
          preview === "mobile" ? "max-w-sm" : "max-w-full"
        )}
      >
        {renderTemplate(previewSite)}
      </div>
    </div>
  );
}

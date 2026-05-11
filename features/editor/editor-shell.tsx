"use client";

import type { Prisma } from "@prisma/client";

import { BlockListPanel } from "./block-list-panel";
import { PropertiesPanel } from "./properties-panel";
import { PreviewPane } from "./preview-pane";
import { EditorTopbar } from "./editor-topbar";

type FullSite = Prisma.SiteGetPayload<{
  include: {
    contentBlocks: true;
    menuCategories: { include: { items: true } };
  };
}>;

type EditorShellProps = {
  site: FullSite;
  rootDomain: string;
};

export function EditorShell({ site, rootDomain }: EditorShellProps) {
  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      <EditorTopbar
        siteName={site.name}
        siteSlug={site.slug}
        rootDomain={rootDomain}
      />
      <div className="flex flex-1 overflow-hidden">
        <BlockListPanel />
        <PreviewPane site={site} />
        <PropertiesPanel />
      </div>
    </div>
  );
}

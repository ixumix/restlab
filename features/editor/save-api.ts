"use client";

import type { BlockKey } from "@prisma/client";

import type { EditorBlock } from "./store";

export async function saveBlock(siteId: string, block: EditorBlock): Promise<void> {
  const res = await fetch(`/api/sites/${siteId}/content/${block.blockKey}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      enabled: block.enabled,
      sortOrder: block.sortOrder,
      data: block.data,
    }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`Save failed: ${res.status} ${msg}`);
  }
}

export async function saveOrder(
  siteId: string,
  order: { blockKey: BlockKey; sortOrder: number; enabled: boolean }[]
): Promise<void> {
  const res = await fetch(`/api/sites/${siteId}/content/reorder`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ order }),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(`Reorder failed: ${res.status} ${msg}`);
  }
}

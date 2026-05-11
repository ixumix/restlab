"use client";

import { useEffect } from "react";

import { useEditorStore, type EditorBlock } from "./store";

type Props = {
  siteId: string;
  blocks: EditorBlock[];
};

// Thin client island that pushes initial server data into the Zustand store
// exactly once per site. Rendered alongside the editor shell so the rest of
// the editor can assume store is already hydrated.
export function EditorHydrator({ siteId, blocks }: Props) {
  const hydrate = useEditorStore((s) => s.hydrate);

  useEffect(() => {
    hydrate(siteId, blocks);
  }, [siteId, blocks, hydrate]);

  return null;
}

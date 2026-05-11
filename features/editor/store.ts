"use client";

import { create } from "zustand";
import type { BlockKey } from "@prisma/client";

export type EditorBlock = {
  id: string;
  blockKey: BlockKey;
  enabled: boolean;
  sortOrder: number;
  data: Record<string, unknown>;
};

export type PreviewMode = "desktop" | "mobile";

type EditorState = {
  siteId: string | null;
  blocks: EditorBlock[];
  selectedBlockKey: BlockKey | null;
  dirty: Record<BlockKey, boolean>;
  orderDirty: boolean;
  saving: Partial<Record<BlockKey, boolean>>;
  lastSavedAt: number | null;
  preview: PreviewMode;

  // Lifecycle
  hydrate: (siteId: string, blocks: EditorBlock[]) => void;

  // Selection
  selectBlock: (blockKey: BlockKey | null) => void;

  // Editing
  updateBlockData: (blockKey: BlockKey, data: Record<string, unknown>) => void;
  setBlockEnabled: (blockKey: BlockKey, enabled: boolean) => void;
  reorderBlocks: (orderedKeys: BlockKey[]) => void;

  // Persistence
  markSaving: (blockKey: BlockKey, saving: boolean) => void;
  markSaved: (blockKey: BlockKey) => void;
  clearOrderDirty: () => void;

  // Preview
  setPreview: (mode: PreviewMode) => void;
};

const emptyDirty = {} as Record<BlockKey, boolean>;

export const useEditorStore = create<EditorState>((set) => ({
  siteId: null,
  blocks: [],
  selectedBlockKey: null,
  dirty: emptyDirty,
  orderDirty: false,
  saving: {},
  lastSavedAt: null,
  preview: "desktop",

  hydrate: (siteId, blocks) =>
    set({
      siteId,
      blocks: [...blocks].sort((a, b) => a.sortOrder - b.sortOrder),
      selectedBlockKey: blocks[0]?.blockKey ?? null,
      dirty: {} as Record<BlockKey, boolean>,
      orderDirty: false,
      saving: {},
    }),

  selectBlock: (blockKey) => set({ selectedBlockKey: blockKey }),

  updateBlockData: (blockKey, data) =>
    set((state) => ({
      blocks: state.blocks.map((b) =>
        b.blockKey === blockKey ? { ...b, data: { ...b.data, ...data } } : b
      ),
      dirty: { ...state.dirty, [blockKey]: true },
    })),

  setBlockEnabled: (blockKey, enabled) =>
    set((state) => ({
      blocks: state.blocks.map((b) =>
        b.blockKey === blockKey ? { ...b, enabled } : b
      ),
      dirty: { ...state.dirty, [blockKey]: true },
    })),

  reorderBlocks: (orderedKeys) =>
    set((state) => {
      const byKey = new Map(state.blocks.map((b) => [b.blockKey, b]));
      const reordered = orderedKeys
        .map((key, index) => {
          const existing = byKey.get(key);
          if (!existing) return null;
          return { ...existing, sortOrder: index };
        })
        .filter((b): b is EditorBlock => b !== null);
      return { blocks: reordered, orderDirty: true };
    }),

  markSaving: (blockKey, saving) =>
    set((state) => ({ saving: { ...state.saving, [blockKey]: saving } })),

  markSaved: (blockKey) =>
    set((state) => {
      const nextDirty = { ...state.dirty };
      delete nextDirty[blockKey];
      return {
        dirty: nextDirty,
        saving: { ...state.saving, [blockKey]: false },
        lastSavedAt: Date.now(),
      };
    }),

  clearOrderDirty: () => set({ orderDirty: false, lastSavedAt: Date.now() }),

  setPreview: (preview) => set({ preview }),
}));

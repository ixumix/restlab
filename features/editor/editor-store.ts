import { create } from "zustand";

export type EditorBlockKey = "hero" | "about" | "menu" | "gallery" | "hours_map" | "contacts" | "booking";

type EditorState = {
  selectedBlock: EditorBlockKey;
  previewMode: "desktop" | "mobile";
  dirtyBlocks: EditorBlockKey[];
  selectBlock: (block: EditorBlockKey) => void;
  setPreviewMode: (mode: "desktop" | "mobile") => void;
  markDirty: (block: EditorBlockKey) => void;
  markSaved: (block: EditorBlockKey) => void;
};

export const useEditorStore = create<EditorState>((set) => ({
  selectedBlock: "hero",
  previewMode: "desktop",
  dirtyBlocks: [],
  selectBlock: (block) => set({ selectedBlock: block }),
  setPreviewMode: (mode) => set({ previewMode: mode }),
  markDirty: (block) =>
    set((state) => ({
      dirtyBlocks: state.dirtyBlocks.includes(block) ? state.dirtyBlocks : [...state.dirtyBlocks, block]
    })),
  markSaved: (block) =>
    set((state) => ({
      dirtyBlocks: state.dirtyBlocks.filter((dirtyBlock) => dirtyBlock !== block)
    }))
}));

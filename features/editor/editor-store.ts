import { create } from "zustand";

import type {
  AboutBlockData,
  BlockKey,
  BookingBlockData,
  ContactsBlockData,
  HeroBlockData,
  HoursMapBlockData,
  PublicSiteView,
  SiteStatus,
} from "@/lib/site-types";

export type EditorBlockKey = Extract<
  BlockKey,
  "hero" | "about" | "menu" | "gallery" | "hours_map" | "contacts" | "booking"
>;

export type EditableContent = {
  hero: HeroBlockData;
  about: AboutBlockData;
  contacts: ContactsBlockData;
  hours_map: HoursMapBlockData;
  booking: BookingBlockData;
};

type SaveBlockKey = keyof EditableContent;

type Toast = { type: "success" | "error"; text: string };

type EditorState = {
  siteId: string | null;
  slug: string;
  status: SiteStatus;
  publishedAt: string | null;
  rootDomain: string;
  content: EditableContent;
  selectedBlock: EditorBlockKey;
  previewMode: "desktop" | "mobile";
  dirty: SaveBlockKey[];
  isSaving: boolean;
  isPublishing: boolean;
  toast: Toast | null;
  hydrate: (site: PublicSiteView, rootDomain: string) => void;
  selectBlock: (block: EditorBlockKey) => void;
  setPreviewMode: (mode: "desktop" | "mobile") => void;
  setToast: (toast: Toast | null) => void;
  patchHero: (patch: Partial<HeroBlockData>) => void;
  patchAbout: (patch: Partial<AboutBlockData>) => void;
  patchContacts: (patch: Partial<ContactsBlockData>) => void;
  patchHoursMap: (patch: Partial<HoursMapBlockData>) => void;
  patchBooking: (patch: Partial<BookingBlockData>) => void;
  saveAll: () => Promise<void>;
  publish: () => Promise<void>;
  unpublish: () => Promise<void>;
};

function markDirty(prev: SaveBlockKey[], key: SaveBlockKey): SaveBlockKey[] {
  return prev.includes(key) ? prev : [...prev, key];
}

function clearDirty(prev: SaveBlockKey[], keys: SaveBlockKey[]): SaveBlockKey[] {
  if (keys.length === 0) return prev;
  const set = new Set(keys);
  return prev.filter((entry) => !set.has(entry));
}

async function putBlock(
  siteId: string,
  blockKey: BlockKey,
  data: Record<string, unknown>,
): Promise<void> {
  const response = await fetch(`/api/sites/${siteId}/content/${blockKey}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data }),
  });
  if (!response.ok) {
    const payload = (await response.json().catch(() => ({}))) as { error?: string };
    throw new Error(payload.error ?? "Не удалось сохранить блок");
  }
}

export const useEditorStore = create<EditorState>((set, get) => ({
  siteId: null,
  slug: "",
  status: "draft",
  publishedAt: null,
  rootDomain: "ourdomain.com",
  content: {
    hero: { title: "", subtitle: "", ctaLabel: "" },
    about: { title: "", text: "" },
    contacts: { phone: "", address: "", instagram: "", telegram: "", whatsapp: "" },
    hours_map: { lines: [], mapEmbedUrl: "" },
    booking: { enabled: true, successMessage: "" },
  },
  selectedBlock: "hero",
  previewMode: "desktop",
  dirty: [],
  isSaving: false,
  isPublishing: false,
  toast: null,
  hydrate: (site, rootDomain) =>
    set({
      siteId: site.id,
      slug: site.slug,
      status: site.status,
      publishedAt: null,
      rootDomain,
      content: {
        hero: site.hero,
        about: site.about,
        contacts: site.contacts,
        hours_map: site.hoursMap,
        booking: site.booking,
      },
      selectedBlock: "hero",
      previewMode: "desktop",
      dirty: [],
      isSaving: false,
      isPublishing: false,
      toast: null,
    }),
  selectBlock: (block) => set({ selectedBlock: block }),
  setPreviewMode: (mode) => set({ previewMode: mode }),
  setToast: (toast) => set({ toast }),
  patchHero: (patch) =>
    set((state) => ({
      content: { ...state.content, hero: { ...state.content.hero, ...patch } },
      dirty: markDirty(state.dirty, "hero"),
      toast: null,
    })),
  patchAbout: (patch) =>
    set((state) => ({
      content: { ...state.content, about: { ...state.content.about, ...patch } },
      dirty: markDirty(state.dirty, "about"),
      toast: null,
    })),
  patchContacts: (patch) =>
    set((state) => ({
      content: { ...state.content, contacts: { ...state.content.contacts, ...patch } },
      dirty: markDirty(state.dirty, "contacts"),
      toast: null,
    })),
  patchHoursMap: (patch) =>
    set((state) => ({
      content: { ...state.content, hours_map: { ...state.content.hours_map, ...patch } },
      dirty: markDirty(state.dirty, "hours_map"),
      toast: null,
    })),
  patchBooking: (patch) =>
    set((state) => ({
      content: { ...state.content, booking: { ...state.content.booking, ...patch } },
      dirty: markDirty(state.dirty, "booking"),
      toast: null,
    })),
  saveAll: async () => {
    const { siteId, dirty, content } = get();
    if (!siteId || dirty.length === 0) {
      return;
    }
    set({ isSaving: true, toast: null });
    const succeeded: SaveBlockKey[] = [];
    try {
      for (const key of dirty) {
        await putBlock(siteId, key, content[key] as unknown as Record<string, unknown>);
        succeeded.push(key);
      }
      set((state) => ({
        dirty: clearDirty(state.dirty, succeeded),
        isSaving: false,
        toast: { type: "success", text: "Изменения сохранены" },
      }));
    } catch (error) {
      set((state) => ({
        dirty: clearDirty(state.dirty, succeeded),
        isSaving: false,
        toast: {
          type: "error",
          text: error instanceof Error ? error.message : "Ошибка сохранения",
        },
      }));
    }
  },
  publish: async () => {
    const { siteId, dirty } = get();
    if (!siteId) return;

    if (dirty.length > 0) {
      await get().saveAll();
      if (get().dirty.length > 0) {
        return;
      }
    }

    set({ isPublishing: true, toast: null });
    try {
      const response = await fetch(`/api/sites/${siteId}/publish`, { method: "POST" });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Не удалось опубликовать сайт");
      }
      const data = (await response.json()) as {
        site: { status: SiteStatus; publishedAt: string | null; slug: string };
      };
      set({
        status: data.site.status,
        publishedAt: data.site.publishedAt,
        slug: data.site.slug,
        isPublishing: false,
        toast: { type: "success", text: "Сайт опубликован" },
      });
    } catch (error) {
      set({
        isPublishing: false,
        toast: {
          type: "error",
          text: error instanceof Error ? error.message : "Ошибка публикации",
        },
      });
    }
  },
  unpublish: async () => {
    const { siteId } = get();
    if (!siteId) return;

    set({ isPublishing: true, toast: null });
    try {
      const response = await fetch(`/api/sites/${siteId}/publish`, { method: "DELETE" });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Не удалось снять с публикации");
      }
      const data = (await response.json()) as { site: { status: SiteStatus; slug: string } };
      set({
        status: data.site.status,
        slug: data.site.slug,
        isPublishing: false,
        toast: { type: "success", text: "Сайт переведён в черновик" },
      });
    } catch (error) {
      set({
        isPublishing: false,
        toast: { type: "error", text: error instanceof Error ? error.message : "Ошибка" },
      });
    }
  },
}));

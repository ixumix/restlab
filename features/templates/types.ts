import type { BlockKey, SiteType } from "@prisma/client";

export type BlockData = Record<string, unknown>;

export type BlockPreset = {
  blockKey: BlockKey;
  enabled: boolean;
  sortOrder: number;
  data: BlockData;
};

export type Template = {
  id: string;
  name: string;
  description: string;
  supportedTypes: SiteType[];
  theme: {
    colors: { background: string; foreground: string; accent: string };
    fonts: { heading: string; body: string };
  };
  defaultBlocks: BlockPreset[];
};

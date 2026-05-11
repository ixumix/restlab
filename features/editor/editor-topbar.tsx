"use client";

import Link from "next/link";
import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { useEditorStore } from "./store";
import { saveBlock, saveOrder } from "./save-api";

type EditorTopbarProps = {
  siteName: string;
  siteSlug: string;
  rootDomain: string;
};

export function EditorTopbar({ siteName, siteSlug, rootDomain }: EditorTopbarProps) {
  const preview = useEditorStore((s) => s.preview);
  const setPreview = useEditorStore((s) => s.setPreview);
  const dirty = useEditorStore((s) => s.dirty);
  const orderDirty = useEditorStore((s) => s.orderDirty);
  const siteId = useEditorStore((s) => s.siteId);
  const blocks = useEditorStore((s) => s.blocks);
  const markSaving = useEditorStore((s) => s.markSaving);
  const markSaved = useEditorStore((s) => s.markSaved);
  const clearOrderDirty = useEditorStore((s) => s.clearOrderDirty);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dirtyKeys = Object.keys(dirty).filter((k) => dirty[k as keyof typeof dirty]);
  const hasChanges = dirtyKeys.length > 0 || orderDirty;

  async function handleSave() {
    if (!siteId || saving) return;
    setSaving(true);
    setError(null);
    try {
      // Save only dirty blocks in parallel.
      await Promise.all(
        dirtyKeys.map(async (key) => {
          const block = blocks.find((b) => b.blockKey === key);
          if (!block) return;
          markSaving(block.blockKey, true);
          await saveBlock(siteId, block);
          markSaved(block.blockKey);
        })
      );

      if (orderDirty) {
        await saveOrder(
          siteId,
          blocks.map((b) => ({
            blockKey: b.blockKey,
            sortOrder: b.sortOrder,
            enabled: b.enabled,
          }))
        );
        clearOrderDirty();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-background px-4 py-2">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard">← Dashboard</Link>
        </Button>
        <div className="flex flex-col">
          <span className="text-sm font-medium">{siteName}</span>
          <span className="text-xs text-muted-foreground">
            {siteSlug}.{rootDomain}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="inline-flex rounded-md border p-0.5">
          <button
            type="button"
            aria-label="Desktop preview"
            onClick={() => setPreview("desktop")}
            className={cn(
              "inline-flex h-7 items-center gap-1 rounded px-2 text-xs",
              preview === "desktop" ? "bg-secondary" : "text-muted-foreground"
            )}
          >
            <Monitor className="h-3.5 w-3.5" />
            Desktop
          </button>
          <button
            type="button"
            aria-label="Mobile preview"
            onClick={() => setPreview("mobile")}
            className={cn(
              "inline-flex h-7 items-center gap-1 rounded px-2 text-xs",
              preview === "mobile" ? "bg-secondary" : "text-muted-foreground"
            )}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Mobile
          </button>
        </div>

        {error ? (
          <span className="text-xs text-destructive">{error}</span>
        ) : null}

        <Button size="sm" onClick={handleSave} disabled={!hasChanges || saving}>
          {saving ? "Сохранение..." : hasChanges ? "Сохранить" : "Сохранено"}
        </Button>
      </div>
    </div>
  );
}

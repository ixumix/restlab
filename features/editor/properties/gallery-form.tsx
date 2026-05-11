"use client";

import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type GalleryData = {
  heading?: string;
  images?: string[];
};

export function GalleryForm({ data }: { data: Record<string, unknown> }) {
  const d = data as GalleryData;
  const images = d.images ?? [];
  const update = useEditorStore((s) => s.updateBlockData);

  function setImageAt(index: number, url: string) {
    const next = images.slice();
    next[index] = url;
    update("gallery", { images: next });
  }

  function removeImageAt(index: number) {
    const next = images.filter((_, i) => i !== index);
    update("gallery", { images: next });
  }

  function addImage() {
    update("gallery", { images: [...images, ""] });
  }

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="gallery-heading">
        <Input
          id="gallery-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("gallery", { heading: e.target.value })}
        />
      </FieldGroup>

      <div className="space-y-2">
        <div className="text-sm font-medium">Изображения (URL)</div>
        {images.length === 0 ? (
          <p className="text-xs text-muted-foreground">Пока нет фото.</p>
        ) : null}
        <div className="space-y-2">
          {images.map((url, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                value={url}
                placeholder="https://..."
                onChange={(e) => setImageAt(i, e.target.value)}
              />
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => removeImageAt(i)}
                aria-label="Удалить"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button type="button" variant="outline" size="sm" onClick={addImage}>
          + Добавить
        </Button>
      </div>

      <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
        Загрузка фото с диска — в Sprint 4.
      </p>
    </div>
  );
}

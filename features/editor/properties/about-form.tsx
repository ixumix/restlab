"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type AboutData = {
  heading?: string;
  text?: string;
  imageUrl?: string | null;
};

export function AboutForm({ data }: { data: Record<string, unknown> }) {
  const d = data as AboutData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="about-heading">
        <Input
          id="about-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("about", { heading: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Описание" htmlFor="about-text">
        <Textarea
          id="about-text"
          rows={6}
          value={d.text ?? ""}
          onChange={(e) => update("about", { text: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Фото (URL)" htmlFor="about-image">
        <Input
          id="about-image"
          value={d.imageUrl ?? ""}
          placeholder="https://..."
          onChange={(e) => update("about", { imageUrl: e.target.value || null })}
        />
      </FieldGroup>
    </div>
  );
}

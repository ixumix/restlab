"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type SeoData = {
  title?: string;
  description?: string;
  ogImageUrl?: string | null;
};

export function SeoForm({ data }: { data: Record<string, unknown> }) {
  const d = data as SeoData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Title" htmlFor="seo-title">
        <Input
          id="seo-title"
          value={d.title ?? ""}
          onChange={(e) => update("seo", { title: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Description" htmlFor="seo-description">
        <Textarea
          id="seo-description"
          rows={3}
          value={d.description ?? ""}
          onChange={(e) => update("seo", { description: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="OG image (URL)" htmlFor="seo-og">
        <Input
          id="seo-og"
          value={d.ogImageUrl ?? ""}
          placeholder="https://..."
          onChange={(e) => update("seo", { ogImageUrl: e.target.value || null })}
        />
      </FieldGroup>
    </div>
  );
}

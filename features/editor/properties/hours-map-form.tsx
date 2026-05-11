"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type HoursMapData = {
  heading?: string;
  address?: string;
  hours?: string;
  mapEmbedUrl?: string;
};

export function HoursMapForm({ data }: { data: Record<string, unknown> }) {
  const d = data as HoursMapData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="hm-heading">
        <Input
          id="hm-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("hours_map", { heading: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Адрес" htmlFor="hm-address">
        <Input
          id="hm-address"
          value={d.address ?? ""}
          onChange={(e) => update("hours_map", { address: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Часы работы" htmlFor="hm-hours">
        <Textarea
          id="hm-hours"
          rows={3}
          value={d.hours ?? ""}
          onChange={(e) => update("hours_map", { hours: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Яндекс.Карты embed URL" htmlFor="hm-map">
        <Input
          id="hm-map"
          value={d.mapEmbedUrl ?? ""}
          placeholder="https://yandex.ru/map-widget/..."
          onChange={(e) => update("hours_map", { mapEmbedUrl: e.target.value })}
        />
      </FieldGroup>
    </div>
  );
}

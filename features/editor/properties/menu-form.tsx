"use client";

import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type MenuData = { heading?: string };

export function MenuForm({ data }: { data: Record<string, unknown> }) {
  const d = data as MenuData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="menu-heading">
        <Input
          id="menu-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("menu", { heading: e.target.value })}
        />
      </FieldGroup>
      <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
        Категории и блюда редактируются на отдельном экране «Меню» (Sprint 4).
      </p>
    </div>
  );
}

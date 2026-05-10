"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type EditableMenuItem = {
  id: string;
  title: string;
  description: string;
  price: string;
  tags: string[];
};

type MenuItemEditorProps = {
  item: EditableMenuItem;
  onSave: (item: EditableMenuItem) => Promise<void>;
  onCancel: () => void;
};

export function MenuItemEditor({ item, onSave, onCancel }: MenuItemEditorProps) {
  const [draft, setDraft] = useState(item);
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    setIsSaving(true);
    try {
      await onSave(draft);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm font-medium">Название</label>
        <Input value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Сырники" />
      </div>

      <div>
        <label className="text-sm font-medium">Описание</label>
        <Textarea
          value={draft.description}
          onChange={(event) => setDraft({ ...draft, description: event.target.value })}
          placeholder="Со сметаной и вареньем"
        />
      </div>

      <div>
        <label className="text-sm font-medium">Цена, ₽</label>
        <Input inputMode="decimal" value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="390" />
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="ghost" onClick={onCancel}>
          Отмена
        </Button>
        <Button onClick={handleSave} disabled={isSaving || draft.title.trim().length === 0}>
          {isSaving ? "Сохранение..." : "Сохранить"}
        </Button>
      </div>
    </div>
  );
}

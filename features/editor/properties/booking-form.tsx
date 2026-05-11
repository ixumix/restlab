"use client";

import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type BookingData = {
  heading?: string;
  successText?: string;
};

export function BookingForm({ data }: { data: Record<string, unknown> }) {
  const d = data as BookingData;
  const update = useEditorStore((s) => s.updateBlockData);

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="booking-heading">
        <Input
          id="booking-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("booking", { heading: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Сообщение после отправки" htmlFor="booking-success">
        <Input
          id="booking-success"
          value={d.successText ?? ""}
          onChange={(e) => update("booking", { successText: e.target.value })}
        />
      </FieldGroup>
      <p className="rounded-md bg-muted p-3 text-xs text-muted-foreground">
        Отправка формы и email-уведомления — в Sprint 5.
      </p>
    </div>
  );
}

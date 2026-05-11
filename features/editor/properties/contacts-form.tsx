"use client";

import { Input } from "@/components/ui/input";
import { useEditorStore } from "@/features/editor/store";

import { FieldGroup } from "./field-group";

type ContactsData = {
  heading?: string;
  phone?: string;
  email?: string;
  socials?: { instagram?: string; telegram?: string; vk?: string };
};

export function ContactsForm({ data }: { data: Record<string, unknown> }) {
  const d = data as ContactsData;
  const update = useEditorStore((s) => s.updateBlockData);
  const socials = d.socials ?? {};

  function setSocial(key: "instagram" | "telegram" | "vk", value: string) {
    update("contacts", { socials: { ...socials, [key]: value } });
  }

  return (
    <div className="space-y-4">
      <FieldGroup label="Заголовок" htmlFor="contacts-heading">
        <Input
          id="contacts-heading"
          value={d.heading ?? ""}
          onChange={(e) => update("contacts", { heading: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Телефон" htmlFor="contacts-phone">
        <Input
          id="contacts-phone"
          type="tel"
          value={d.phone ?? ""}
          placeholder="+7 999 000-00-00"
          onChange={(e) => update("contacts", { phone: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Email" htmlFor="contacts-email">
        <Input
          id="contacts-email"
          type="email"
          value={d.email ?? ""}
          onChange={(e) => update("contacts", { email: e.target.value })}
        />
      </FieldGroup>
      <FieldGroup label="Instagram" htmlFor="contacts-ig">
        <Input
          id="contacts-ig"
          value={socials.instagram ?? ""}
          placeholder="https://instagram.com/..."
          onChange={(e) => setSocial("instagram", e.target.value)}
        />
      </FieldGroup>
      <FieldGroup label="Telegram" htmlFor="contacts-tg">
        <Input
          id="contacts-tg"
          value={socials.telegram ?? ""}
          placeholder="https://t.me/..."
          onChange={(e) => setSocial("telegram", e.target.value)}
        />
      </FieldGroup>
      <FieldGroup label="VK" htmlFor="contacts-vk">
        <Input
          id="contacts-vk"
          value={socials.vk ?? ""}
          placeholder="https://vk.com/..."
          onChange={(e) => setSocial("vk", e.target.value)}
        />
      </FieldGroup>
    </div>
  );
}

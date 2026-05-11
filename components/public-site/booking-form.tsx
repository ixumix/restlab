"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type BookingFormProps = {
  slug: string;
  successMessage: string;
};

type Status = { type: "success"; text: string } | { type: "error"; text: string } | null;

export function BookingForm({ slug, successMessage }: BookingFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch(`/api/public/sites/${slug}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          date,
          time,
          guests,
          note: note.length > 0 ? note : undefined,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error ?? "Не удалось отправить заявку");
      }

      setStatus({ type: "success", text: successMessage });
      setName("");
      setPhone("");
      setDate("");
      setTime("19:00");
      setGuests(2);
      setNote("");
    } catch (error) {
      setStatus({
        type: "error",
        text: error instanceof Error ? error.message : "Не удалось отправить заявку",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (status?.type === "success") {
    return (
      <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-6 text-sm text-emerald-900">
        {status.text}
        <button
          type="button"
          className="mt-3 text-xs font-medium underline"
          onClick={() => setStatus(null)}
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form className="mt-4 grid gap-3" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1 block font-medium">Имя</span>
          <Input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Иван"
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Телефон</span>
          <Input
            required
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="+7 999 000 00 00"
            inputMode="tel"
          />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="text-sm">
          <span className="mb-1 block font-medium">Дата</span>
          <Input
            required
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Время</span>
          <Input
            required
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
          />
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Гостей</span>
          <Input
            required
            type="number"
            min={1}
            max={20}
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
          />
        </label>
      </div>
      <label className="text-sm">
        <span className="mb-1 block font-medium">Комментарий</span>
        <Textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Особые пожелания, аллергии и т. д."
          maxLength={500}
        />
      </label>
      {status?.type === "error" ? (
        <p className="text-sm text-red-600">{status.text}</p>
      ) : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Отправляем..." : "Отправить заявку"}
      </Button>
    </form>
  );
}

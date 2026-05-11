type BookingData = {
  heading?: string;
  successText?: string;
};

// Booking form is just a placeholder for MVP public renderer. The POST endpoint
// is wired in Sprint 5; for now the form would no-op to keep SSR pages
// fully static.
export function BookingBlock({
  data,
}: {
  data: Record<string, unknown>;
  siteSlug: string;
}) {
  const d = data as BookingData;
  return (
    <section id="booking" className="px-6 py-16">
      <div className="mx-auto max-w-xl">
        <h2 className="text-3xl font-semibold tracking-tight">
          {d.heading || "Забронировать стол"}
        </h2>
        <form className="mt-6 space-y-3 opacity-75">
          <input
            type="text"
            placeholder="Имя"
            className="w-full rounded-md border border-black/10 bg-white px-3 py-2"
            disabled
          />
          <input
            type="tel"
            placeholder="Телефон"
            className="w-full rounded-md border border-black/10 bg-white px-3 py-2"
            disabled
          />
          <div className="grid grid-cols-3 gap-2">
            <input
              type="date"
              className="rounded-md border border-black/10 bg-white px-3 py-2"
              disabled
            />
            <input
              type="time"
              className="rounded-md border border-black/10 bg-white px-3 py-2"
              disabled
            />
            <input
              type="number"
              placeholder="Гостей"
              min={1}
              className="rounded-md border border-black/10 bg-white px-3 py-2"
              disabled
            />
          </div>
          <button
            type="button"
            className="rounded-md px-5 py-2 text-sm font-medium text-white disabled:opacity-60"
            style={{ backgroundColor: "var(--accent)" }}
            disabled
          >
            Отправить (Sprint 5)
          </button>
        </form>
      </div>
    </section>
  );
}

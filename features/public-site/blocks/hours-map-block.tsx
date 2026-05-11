type HoursMapData = {
  heading?: string;
  address?: string;
  hours?: string;
  mapEmbedUrl?: string;
};

export function HoursMapBlock({ data }: { data: Record<string, unknown> }) {
  const d = data as HoursMapData;
  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
        <div>
          {d.heading ? (
            <h2 className="text-3xl font-semibold tracking-tight">{d.heading}</h2>
          ) : null}
          {d.address ? <p className="mt-4 opacity-80">{d.address}</p> : null}
          {d.hours ? <p className="mt-2 opacity-80">{d.hours}</p> : null}
        </div>
        {d.mapEmbedUrl ? (
          <iframe
            src={d.mapEmbedUrl}
            title="Карта"
            className="h-64 w-full rounded-xl border-0"
            loading="lazy"
          />
        ) : (
          <div className="flex h-64 items-center justify-center rounded-xl bg-black/5 text-sm opacity-60">
            Карта появится после добавления ссылки в редакторе
          </div>
        )}
      </div>
    </section>
  );
}

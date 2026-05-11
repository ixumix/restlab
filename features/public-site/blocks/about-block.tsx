type AboutData = {
  heading?: string;
  text?: string;
  imageUrl?: string | null;
};

export function AboutBlock({ data }: { data: Record<string, unknown> }) {
  const d = data as AboutData;
  return (
    <section className="px-6 py-16">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2 md:items-center">
        {d.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={d.imageUrl} alt="" className="w-full rounded-xl object-cover" />
        ) : (
          <div className="hidden h-64 rounded-xl bg-black/5 md:block" />
        )}
        <div>
          {d.heading ? (
            <h2 className="text-3xl font-semibold tracking-tight">{d.heading}</h2>
          ) : null}
          {d.text ? <p className="mt-4 text-base opacity-80">{d.text}</p> : null}
        </div>
      </div>
    </section>
  );
}

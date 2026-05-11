type GalleryData = {
  heading?: string;
  images?: string[];
};

export function GalleryBlock({ data }: { data: Record<string, unknown> }) {
  const d = data as GalleryData;
  const images = d.images ?? [];
  if (images.length === 0) return null;

  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {d.heading ? (
          <h2 className="text-3xl font-semibold tracking-tight">{d.heading}</h2>
        ) : null}
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
          {images.map((url, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`${url}-${i}`}
              src={url}
              alt=""
              className="aspect-square w-full rounded-lg object-cover"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type HeroData = {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImageUrl?: string | null;
};

export function HeroBlock({ data }: { data: Record<string, unknown> }) {
  const d = data as HeroData;
  return (
    <section
      className="relative flex min-h-[60vh] items-center justify-center px-6 py-20 text-center"
      style={{
        backgroundImage: d.backgroundImageUrl ? `url(${d.backgroundImageUrl})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-3xl">
        {d.title ? (
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">{d.title}</h1>
        ) : null}
        {d.subtitle ? <p className="mt-6 text-lg opacity-80">{d.subtitle}</p> : null}
        {d.ctaText ? (
          <a
            href={d.ctaHref || "#booking"}
            className="mt-8 inline-flex items-center rounded-md px-6 py-3 text-sm font-medium text-white"
            style={{ backgroundColor: "var(--accent)" }}
          >
            {d.ctaText}
          </a>
        ) : null}
      </div>
    </section>
  );
}

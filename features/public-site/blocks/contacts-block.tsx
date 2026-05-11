type ContactsData = {
  heading?: string;
  phone?: string;
  email?: string;
  socials?: { instagram?: string; telegram?: string; vk?: string };
};

export function ContactsBlock({ data }: { data: Record<string, unknown> }) {
  const d = data as ContactsData;
  return (
    <section className="px-6 py-16">
      <div className="mx-auto max-w-5xl">
        {d.heading ? (
          <h2 className="text-3xl font-semibold tracking-tight">{d.heading}</h2>
        ) : null}
        <div className="mt-6 flex flex-wrap gap-6 text-base">
          {d.phone ? (
            <a href={`tel:${d.phone}`} className="underline-offset-4 hover:underline">
              {d.phone}
            </a>
          ) : null}
          {d.email ? (
            <a href={`mailto:${d.email}`} className="underline-offset-4 hover:underline">
              {d.email}
            </a>
          ) : null}
          {d.socials?.instagram ? (
            <a
              href={d.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Instagram
            </a>
          ) : null}
          {d.socials?.telegram ? (
            <a
              href={d.socials.telegram}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Telegram
            </a>
          ) : null}
          {d.socials?.vk ? (
            <a
              href={d.socials.vk}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-4 hover:underline"
            >
              VK
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

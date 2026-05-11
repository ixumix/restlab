import { Metadata } from "next";
import { notFound } from "next/navigation";

import { BookingForm } from "@/components/public-site/booking-form";
import { MenuBlock } from "@/components/public-site/menu-block";
import { Button } from "@/components/ui/button";
import { publicHost } from "@/lib/root-domain";
import { siteTypeLabels } from "@/lib/site-types";
import { loadPublicSite } from "@/lib/sites";

export const revalidate = 60;

type PublicSitePageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: PublicSitePageProps): Promise<Metadata> {
  const site = await loadPublicSite(params.slug);
  if (!site) {
    return { title: "Site not found" };
  }

  const title = site.seo.title.length > 0 ? site.seo.title : `${site.title} — официальный сайт`;
  const description =
    site.seo.description.length > 0 ? site.seo.description : site.hero.subtitle;
  const ogImages = site.seo.ogImageUrl ? [{ url: site.seo.ogImageUrl }] : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `https://${publicHost(site.slug)}`,
      images: ogImages,
    },
  };
}

export default async function PublicSitePage({ params }: PublicSitePageProps) {
  const site = await loadPublicSite(params.slug);

  if (!site) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: site.title,
    address: site.contacts.address,
    telephone: site.contacts.phone,
    url: `https://${publicHost(site.slug)}`,
  };

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-primary px-4 py-24 text-primary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-wide opacity-80">{siteTypeLabels[site.type]}</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight sm:text-7xl">
            {site.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg opacity-90">{site.hero.subtitle}</p>
          {site.booking.enabled ? (
            <a href="#booking">
              <Button className="mt-8" variant="secondary">
                {site.hero.ctaLabel}
              </Button>
            </a>
          ) : null}
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-wide text-muted-foreground">О заведении</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{site.about.title}</h2>
            <p className="mt-4 whitespace-pre-line text-muted-foreground">{site.about.text}</p>
          </div>
          <div className="rounded-2xl bg-muted p-10 text-center text-muted-foreground">
            Фото интерьера
          </div>
        </div>
      </section>

      <MenuBlock categories={site.menu} />

      <section id="hours" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-2xl border bg-card p-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Где мы</h2>
            <p className="mt-3 text-muted-foreground">
              {site.contacts.address.length > 0 ? site.contacts.address : "Адрес ещё не указан"}
            </p>
            <div className="mt-4 space-y-1 text-sm">
              {site.hoursMap.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          {site.hoursMap.mapEmbedUrl ? (
            <iframe
              src={site.hoursMap.mapEmbedUrl}
              title="Карта"
              loading="lazy"
              className="h-72 w-full rounded-xl border"
            />
          ) : (
            <div className="rounded-xl bg-muted p-10 text-center text-muted-foreground">
              Карта появится после добавления embed
            </div>
          )}
        </div>
      </section>

      <section id="contacts" className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-card p-6">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Контакты</p>
            <p className="mt-2 text-lg font-medium">
              {site.contacts.phone.length > 0 ? site.contacts.phone : "Телефон скоро появится"}
            </p>
            <div className="mt-3 space-y-1 text-sm text-muted-foreground">
              {site.contacts.instagram ? <p>Instagram: {site.contacts.instagram}</p> : null}
              {site.contacts.telegram ? <p>Telegram: {site.contacts.telegram}</p> : null}
              {site.contacts.whatsapp ? <p>WhatsApp: {site.contacts.whatsapp}</p> : null}
            </div>
          </div>
          {site.booking.enabled ? (
            <div id="booking" className="md:col-span-2 rounded-2xl border bg-card p-6">
              <p className="text-sm uppercase tracking-wide text-muted-foreground">Бронь стола</p>
              <h2 className="mt-1 text-2xl font-semibold">Забронировать стол</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Оставьте заявку и мы свяжемся с вами для подтверждения.
              </p>
              <BookingForm slug={site.slug} successMessage={site.booking.successMessage} />
            </div>
          ) : (
            <div className="md:col-span-2 rounded-2xl border border-dashed bg-muted/30 p-6 text-sm text-muted-foreground">
              Форма брони временно отключена.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

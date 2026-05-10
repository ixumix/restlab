import { Metadata } from "next";
import { notFound } from "next/navigation";

import { Button } from "@/components/ui/button";
import { MenuBlock } from "@/components/public-site/menu-block";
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

  return {
    title: `${site.title} — официальный сайт`,
    description: site.hero.subtitle,
    openGraph: {
      title: site.title,
      description: site.hero.subtitle,
      type: "website",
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
    "@type": "CafeOrCoffeeShop",
    name: site.title,
    address: site.contacts.address,
    telephone: site.contacts.phone,
    url: `https://${site.slug}.ourdomain.com`,
  };

  return (
    <main className="bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-primary px-4 py-24 text-primary-foreground sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-wide opacity-80">{site.type}</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight sm:text-7xl">{site.hero.title}</h1>
          <p className="mt-6 max-w-2xl text-lg opacity-90">{site.hero.subtitle}</p>
          <Button className="mt-8" variant="secondary">
            {site.hero.ctaLabel}
          </Button>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-wide text-muted-foreground">О заведении</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">{site.about.title}</h2>
            <p className="mt-4 text-muted-foreground">{site.about.text}</p>
          </div>
          <div className="rounded-2xl bg-muted p-10 text-center text-muted-foreground">Фото интерьера</div>
        </div>
      </section>

      <MenuBlock categories={site.menu} />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-muted p-10 text-center text-muted-foreground">Gallery 1</div>
          <div className="rounded-2xl bg-muted p-10 text-center text-muted-foreground">Gallery 2</div>
          <div className="rounded-2xl bg-muted p-10 text-center text-muted-foreground">Gallery 3</div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 rounded-2xl border bg-card p-6 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">Где мы</h2>
            <p className="mt-3 text-muted-foreground">{site.contacts.address}</p>
            <div className="mt-4 space-y-1 text-sm">
              {site.hours.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-muted p-10 text-center text-muted-foreground">Yandex Maps embed</div>
        </div>
      </section>
    </main>
  );
}

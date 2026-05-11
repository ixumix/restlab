import { notFound, redirect } from "next/navigation";

import { SiteSettingsForm } from "@/components/settings/site-settings-form";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ROOT_DOMAIN } from "@/lib/root-domain";

export const dynamic = "force-dynamic";

type SettingsPageProps = {
  params: {
    siteId: string;
  };
};

export default async function SettingsPage({ params }: SettingsPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=/sites/${params.siteId}/settings`);
  }

  const site = await prisma.site.findFirst({
    where: { id: params.siteId, userId: session.user.id },
    select: {
      id: true,
      slug: true,
      type: true,
      status: true,
      updatedAt: true,
      contentBlocks: {
        where: { blockKey: { in: ["hero", "seo"] } },
        select: { blockKey: true, data: true },
      },
    },
  });

  if (!site) {
    notFound();
  }

  const heroBlock = site.contentBlocks.find((block) => block.blockKey === "hero");
  const seoBlock = site.contentBlocks.find((block) => block.blockKey === "seo");

  const heroData = (heroBlock?.data ?? {}) as Record<string, unknown>;
  const seoData = (seoBlock?.data ?? {}) as Record<string, unknown>;

  const seoTitle = typeof seoData.title === "string" ? seoData.title : "";
  const seoDescription = typeof seoData.description === "string" ? seoData.description : "";
  const seoOgImage = typeof seoData.ogImageUrl === "string" ? seoData.ogImageUrl : "";

  const heroTitle = typeof heroData.title === "string" ? heroData.title : site.slug;
  const heroSubtitle = typeof heroData.subtitle === "string" ? heroData.subtitle : "";

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <SiteSettingsForm
        siteId={site.id}
        siteType={site.type}
        rootDomain={ROOT_DOMAIN}
        initialSlug={site.slug}
        initialStatus={site.status}
        initialSeo={{
          title: seoTitle,
          description: seoDescription,
          ogImageUrl: seoOgImage,
        }}
        defaults={{
          title: `${heroTitle} — официальный сайт`,
          description: heroSubtitle,
        }}
      />
    </main>
  );
}

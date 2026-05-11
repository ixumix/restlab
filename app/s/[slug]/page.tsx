import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { prisma } from "@/lib/prisma";
import { renderTemplate } from "@/features/public-site/render-template";

type PublicSitePageProps = {
  params: { slug: string };
};

export const revalidate = 60;

async function findSite(slug: string) {
  return prisma.site.findUnique({
    where: { slug },
    include: {
      contentBlocks: { orderBy: { sortOrder: "asc" } },
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });
}

export async function generateMetadata({
  params,
}: PublicSitePageProps): Promise<Metadata> {
  const site = await findSite(params.slug);
  if (!site) return { title: "Сайт не найден" };

  const seoBlock = site.contentBlocks.find((b) => b.blockKey === "seo");
  const seo = (seoBlock?.data ?? {}) as {
    title?: string;
    description?: string;
    ogImageUrl?: string;
  };
  return {
    title: seo.title || site.name,
    description: seo.description,
    openGraph: {
      title: seo.title || site.name,
      description: seo.description,
      images: seo.ogImageUrl ? [seo.ogImageUrl] : undefined,
    },
  };
}

export default async function PublicSitePage({ params }: PublicSitePageProps) {
  const site = await findSite(params.slug);
  if (!site) notFound();
  if (site.status !== "published" && !process.env.ALLOW_DRAFT_PREVIEW) {
    notFound();
  }
  return renderTemplate(site);
}

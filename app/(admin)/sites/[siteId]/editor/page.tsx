import { notFound } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";
import { EditorShell } from "@/features/editor/editor-shell";
import { EditorHydrator } from "@/features/editor/editor-hydrator";
import type { EditorBlock } from "@/features/editor/store";

type EditorPageProps = { params: { siteId: string } };

export default async function EditorPage({ params }: EditorPageProps) {
  const session = await auth();
  if (!session?.user?.id) return null;

  const site = await prisma.site.findFirst({
    where: { id: params.siteId, userId: session.user.id },
    include: {
      contentBlocks: { orderBy: { sortOrder: "asc" } },
      menuCategories: {
        orderBy: { sortOrder: "asc" },
        include: { items: { orderBy: { sortOrder: "asc" } } },
      },
    },
  });
  if (!site) notFound();

  const initialBlocks: EditorBlock[] = site.contentBlocks.map((b) => ({
    id: b.id,
    blockKey: b.blockKey,
    enabled: b.enabled,
    sortOrder: b.sortOrder,
    data: (b.data ?? {}) as Record<string, unknown>,
  }));

  return (
    <>
      <EditorHydrator siteId={site.id} blocks={initialBlocks} />
      <EditorShell site={site} rootDomain={env.NEXT_PUBLIC_ROOT_DOMAIN} />
    </>
  );
}

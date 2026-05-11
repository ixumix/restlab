import { notFound, redirect } from "next/navigation";

import { EditorShell } from "@/components/editor/editor-shell";
import { auth } from "@/lib/auth";
import { ROOT_DOMAIN } from "@/lib/root-domain";
import { loadEditorSite } from "@/lib/sites";

export const dynamic = "force-dynamic";

type EditorPageProps = {
  params: {
    siteId: string;
  };
};

export default async function EditorPage({ params }: EditorPageProps) {
  const session = await auth();

  if (!session?.user?.id) {
    redirect(`/login?callbackUrl=/sites/${params.siteId}/editor`);
  }

  const site = await loadEditorSite(params.siteId, session.user.id);

  if (!site) {
    notFound();
  }

  return <EditorShell site={site} rootDomain={ROOT_DOMAIN} />;
}

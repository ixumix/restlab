import { notFound } from "next/navigation";

import { EditorShell } from "@/components/editor/editor-shell";
import { sampleSite } from "@/lib/sample-data";

type EditorPageProps = {
  params: {
    siteId: string;
  };
};

export default function EditorPage({ params }: EditorPageProps) {
  if (params.siteId !== sampleSite.id) {
    notFound();
  }

  return <EditorShell site={sampleSite} />;
}

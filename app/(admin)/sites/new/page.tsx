import { redirect } from "next/navigation";

import { NewSiteWizard } from "@/components/wizard/new-site-wizard";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function NewSitePage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/sites/new");
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <header>
        <p className="text-sm text-muted-foreground">Wizard</p>
        <h1 className="text-3xl font-bold tracking-tight">Создать сайт заведения</h1>
      </header>

      <NewSiteWizard />
    </main>
  );
}

import { env } from "@/lib/env";
import { Wizard } from "@/features/wizard/wizard";

export default function NewSitePage() {
  return (
    <section className="mx-auto w-full max-w-2xl">
      <Wizard rootDomain={env.NEXT_PUBLIC_ROOT_DOMAIN} />
    </section>
  );
}

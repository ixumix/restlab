import { revalidatePath } from "next/cache";

// Invalidate ISR cache for a published site page.
// Called from save/publish/unpublish flows when the public page must reflect
// the latest content immediately.
export async function revalidateSite(slug: string) {
  try {
    revalidatePath(`/s/${slug}`);
  } catch (error) {
    // Fail-safe: revalidation is a cache hint, not a correctness boundary.
    // eslint-disable-next-line no-console
    console.warn("[revalidate-site] failed to revalidate", slug, error);
  }
}

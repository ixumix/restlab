import { revalidatePath, revalidateTag } from "next/cache";

export function revalidateSite(slug: string) {
  revalidatePath(`/s/${slug}`);
  revalidateTag(`site:${slug}`);
}

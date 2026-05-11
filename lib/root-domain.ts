export const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "ourdomain.com";

export function publicHost(slug: string): string {
  return `${slug}.${ROOT_DOMAIN}`;
}

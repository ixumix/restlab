const TRANSLIT: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e",
  ж: "zh", з: "z", и: "i", й: "i", к: "k", л: "l", м: "m",
  н: "n", о: "o", п: "p", р: "r", с: "s", т: "t", у: "u",
  ф: "f", х: "h", ц: "c", ч: "ch", ш: "sh", щ: "sch", ъ: "",
  ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

const SLUG_MIN = 3;
const SLUG_MAX = 40;

// Subdomain must be DNS-safe: lowercase latin letters, digits, single hyphens.
const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])$/;

// Words that must not be used as subdomains (they conflict with admin/system routes).
const RESERVED = new Set([
  "admin", "app", "api", "www", "dashboard", "auth", "login", "register",
  "mail", "ftp", "static", "cdn", "s", "public",
]);

export function slugify(input: string): string {
  const transliterated = input
    .toLowerCase()
    .split("")
    .map((ch) => TRANSLIT[ch] ?? ch)
    .join("");

  return transliterated
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, SLUG_MAX);
}

export type SlugValidationError =
  | "too_short"
  | "too_long"
  | "invalid_chars"
  | "reserved";

export function validateSlug(slug: string): SlugValidationError | null {
  if (slug.length < SLUG_MIN) return "too_short";
  if (slug.length > SLUG_MAX) return "too_long";
  if (!SLUG_REGEX.test(slug)) return "invalid_chars";
  if (RESERVED.has(slug)) return "reserved";
  return null;
}

export const SLUG_ERROR_MESSAGES: Record<SlugValidationError, string> = {
  too_short: `Slug должен быть длиной не менее ${SLUG_MIN} символов`,
  too_long: `Slug должен быть не длиннее ${SLUG_MAX} символов`,
  invalid_chars: "Только латиница, цифры и дефисы, без дефисов по краям",
  reserved: "Этот поддомен зарезервирован",
};

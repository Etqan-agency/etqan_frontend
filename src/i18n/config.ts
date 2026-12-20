export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/** Public URL of a path in a locale. English lives at the root, Arabic under /ar. */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/**
 * hreflang map for a path, for `alternates.languages`. Pass `locales` when the page doesn't exist in every
 * language (e.g. an article written only in Arabic): only those languages are listed, so no alternate points
 * at a 404. x-default is the English page, and is left out when there is no English version.
 */
export function languageAlternates(path = "/", locales: readonly Locale[] = LOCALES) {
  const map: Partial<Record<Locale | "x-default", string>> = {};
  for (const l of locales) map[l] = localePath(l, path);
  if (locales.includes("en")) map["x-default"] = localePath("en", path);
  return map;
}

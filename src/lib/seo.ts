import type { Metadata } from "next";
import { LOCALES, languageAlternates, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { SITE_URL } from "./site";

/**
 * Pages are indexable by default now that they carry real copy. A page opts out with the dashboard's
 * "noindex" flag; NEXT_PUBLIC_NOINDEX_SITE=true keeps a whole staging deployment out of search.
 */
export const NOINDEX_SITE = process.env.NEXT_PUBLIC_NOINDEX_SITE === "true";

export const isIndexable = (noindex?: boolean) => !NOINDEX_SITE && !noindex;

export const absoluteUrl = (locale: Locale, path: string) => {
  const p = localePath(locale, path);
  return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
};

/**
 * True when a dashboard canonical override points somewhere other than this page itself
 * (relative or absolute, trailing slash ignored).
 */
export function canonicalElsewhere(locale: Locale, path: string, canonical?: string) {
  if (!canonical) return false;
  const strip = (u: string) => u.replace(/\/+$/, "") || "/";
  const target = strip(canonical.startsWith(SITE_URL) ? canonical.slice(SITE_URL.length) || "/" : canonical);
  return target !== strip(localePath(locale, path));
}

/** Search results cut descriptions at roughly this length. */
const DESCRIPTION_MAX = 158;

/**
 * Shorten a long description for search results: end on a full sentence when enough of the text fits,
 * otherwise on a whole word. Shorter text is returned unchanged.
 */
export function clipDescription(text: string, max = DESCRIPTION_MAX): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const sentence = Math.max(head.lastIndexOf(". "), head.lastIndexOf("؟ "), head.lastIndexOf("? "));
  if (sentence >= max * 0.55) return head.slice(0, sentence + 1);
  return `${head.slice(0, head.lastIndexOf(" ")).replace(/[\s,،:;·]+$/, "")}…`;
}

export function pageMetadata({
  locale, path, title, description: fullDescription, image, noindex, absoluteTitle, canonical, locales = LOCALES,
}: {
  locale: Locale; path: string; title: string; description: string; image?: string; noindex?: boolean;
  /** Dashboard "canonical URL" override (e.g. a syndicated article); defaults to this page. */
  canonical?: string;
  /** Use the title as-is (no " | ETQAN" suffix) — for titles that already contain the brand. */
  absoluteTitle?: boolean;
  /** Languages this page exists in (default: all). Only these get hreflang alternates. */
  locales?: readonly Locale[];
}): Metadata {
  const description = clipDescription(fullDescription);
  const t = getDictionary(locale);
  const index = isIndexable(noindex);
  // A page canonicalised to another URL must not also claim hreflang alternates of its own:
  // the two signals contradict each other and search engines drop both.
  const elsewhere = canonicalElsewhere(locale, path, canonical);
  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: canonical || localePath(locale, path),
      ...(elsewhere ? {} : { languages: languageAlternates(path, locales) }),
    },
    openGraph: {
      title,
      description,
      url: localePath(locale, path),
      locale: t.meta.ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => getDictionary(l).meta.ogLocale),
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
    robots: { index, follow: true },
  };
}

/** Render a JSON-LD object safely. */
export const jsonLd = (data: unknown) => ({
  __html: JSON.stringify({ "@context": "https://schema.org", ...(data as object) }).replace(/</g, "\\u003c"),
});

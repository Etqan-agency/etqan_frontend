/** Canonical origin for metadata, sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.etqanpp.com").replace(/\/+$/, "");

export const SITE_NAME = "ETQAN";
export const SITE_TITLE = "ETQAN — Software Development & Digital Solutions Company in Egypt";
export const SITE_DESCRIPTION =
  "ETQAN designs and builds websites, mobile apps and custom business software for companies in Egypt and the Gulf — software products and solutions, from first idea to launch and support.";

/** Optional integrations — each is off until its env var is set. */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "";
/** Microsoft Clarity project id; loaded by ConsentBanner only after analytics consent, never on noindex deployments. */
export const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "";

/**
 * Search-console ownership tags (Google Search Console, Bing Webmaster Tools, Yandex Webmaster), for
 * `metadata.verification`. Only the ones that are set render a <meta> tag.
 */
export function siteVerification() {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  const yandex = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION?.trim();
  if (!google && !bing && !yandex) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(yandex ? { yandex } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

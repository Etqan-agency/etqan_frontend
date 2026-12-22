import { blogIsLive, getServices } from "./api";
import { SOLUTIONS, solutionPath } from "./solutions";
import { LOCALES, localePath, type Locale } from "@/i18n/config";
import { getCopy, getLegalCopy } from "@/i18n";

export type NavChild = { label: string; href: string; description: string };
/** A main-menu link. `children` turns it into a menu (desktop dropdown, nested list on mobile). */
export type NavLink = { label: string; href: string; children?: NavChild[] };

/**
 * Main navigation for a locale. Blog is listed only once it has enough published articles
 * (an empty blog in the menu reads as an abandoned site). Services carries every service page,
 * so visitors can jump straight to the one they need from anywhere.
 * `locales` lists the languages the current page exists in; when the other language is missing (an article
 * written in one language only) the language switch goes to that language's section index instead of a 404.
 */
export async function getNav(locale: Locale, path: string, locales: readonly Locale[] = LOCALES) {
  const t = (await getCopy(locale)).nav;
  const menu = (await getLegalCopy(locale)).menu;
  const p = (x: string) => localePath(locale, x);
  const [showBlog, services] = await Promise.all([blogIsLive(locale), getServices(locale)]);
  const links: NavLink[] = [
    { label: t.about, href: p("/about") },
    {
      label: t.services,
      href: p("/services"),
      children: [
        ...SOLUTIONS.map((s) => ({ label: s.copy[locale].name, href: p(solutionPath(s.slug)), description: s.copy[locale].card })),
        ...services.map((s) => ({ label: s.title, href: p(`/services/${s.slug}`), description: s.description })),
      ],
    },
    { label: t.projects, href: p("/projects") },
    ...(showBlog ? [{ label: t.blog, href: p("/blog") }] : []),
    { label: t.tools, href: p("/tools") },
    { label: t.contact, href: p("/contact") },
  ];
  const other: Locale = locale === "ar" ? "en" : "ar";
  const section = `/${path.split("/").filter(Boolean)[0] ?? ""}`;
  return {
    links,
    showBlog,
    menu,
    homeHref: p("/"),
    contactHref: p("/contact"),
    switchHref: localePath(other, locales.includes(other) ? path : section),
    switchLang: other,
  };
}

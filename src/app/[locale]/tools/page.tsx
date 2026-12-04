import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InnerPage from "@/components/detail/InnerPage";
import Breadcrumbs from "@/components/detail/Breadcrumbs";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getCopy } from "@/i18n";

export const revalidate = 60;

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const h = (await getCopy(locale)).tools.hub;
  return pageMetadata({ locale, path: "/tools", title: h.metaTitle, description: h.metaDescription, absoluteTitle: true });
}

export default async function ToolsHub({ params }: Params) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = await getCopy(locale);
  const h = t.tools.hub;
  const tools = [
    { href: "/tools/project-cost-calculator", title: h.calcTitle, text: h.calcText },
    { href: "/tools/website-or-app-quiz", title: h.quizTitle, text: h.quizText },
  ];
  const schema = {
    "@type": "CollectionPage",
    name: h.metaTitle,
    url: absoluteUrl(locale, "/tools"),
    inLanguage: locale,
  };
  return (
    <InnerPage locale={locale} path="/tools">
      <section className="px-6 pb-16 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1520px]">
          <Breadcrumbs items={[{ name: t.detail.home, href: localePath(locale, "/") }, { name: h.eyebrow, href: localePath(locale, "/tools") }]} />
          <h1 className="mt-12 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] md:text-8xl">{h.h1}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{h.intro}</p>
        </div>
      </section>
      <section className="border-t border-border px-6 py-16 md:px-10 md:py-24">
        <ul className="mx-auto grid max-w-[1520px] gap-8 md:grid-cols-2">
          {tools.map((x) => (
            <li key={x.href}>
              <Link href={localePath(locale, x.href)} className="group block h-full rounded-2xl border border-border p-8 transition-colors hover:border-primary md:p-12">
                <h2 className="text-3xl font-medium tracking-[-0.03em] transition-colors group-hover:text-primary md:text-4xl">{x.title}</h2>
                <p className="mt-4 leading-relaxed text-muted">{x.text}</p>
                <span className="mt-8 inline-block text-[11px] font-medium uppercase tracking-[0.3em] text-primary">{h.open} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </InnerPage>
  );
}

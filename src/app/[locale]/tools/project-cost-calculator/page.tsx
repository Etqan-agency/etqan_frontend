import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "@/components/detail/InnerPage";
import Breadcrumbs from "@/components/detail/Breadcrumbs";
import Faqs from "@/components/detail/Faqs";
import CostCalculator from "@/components/tools/CostCalculator";
import { getSite } from "@/lib/api";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getCopy } from "@/i18n";

export const revalidate = 60;

const PATH = "/tools/project-cost-calculator";
type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = (await getCopy(locale)).tools.calc;
  return pageMetadata({ locale, path: PATH, title: c.metaTitle, description: c.metaDescription, absoluteTitle: true });
}

export default async function CostCalculatorPage({ params }: Params) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = await getCopy(locale);
  const c = t.tools.calc;
  const site = await getSite(locale);
  const schema = {
    "@type": "WebApplication",
    name: c.h1,
    url: absoluteUrl(locale, PATH),
    description: c.metaDescription,
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <InnerPage locale={locale} path={PATH} withContact={false}>
      <section className="px-6 pb-12 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1520px]">
          <Breadcrumbs
            items={[
              { name: t.detail.home, href: localePath(locale, "/") },
              { name: t.tools.hub.eyebrow, href: localePath(locale, "/tools") },
              { name: c.eyebrow, href: localePath(locale, PATH) },
            ]}
          />
          <h1 className="mt-12 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] md:text-7xl">{c.h1}</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{c.intro}</p>
        </div>
      </section>
      <section className="border-t border-border px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-[1520px]">
          <CostCalculator t={c} locale={locale} fallbackEmail={site.contact.email} privacy={{ note: t.form.privacyNote, link: t.form.privacyLink }} />
        </div>
      </section>
      <Faqs heading={t.faqs.title} faqs={c.faqs} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </InnerPage>
  );
}

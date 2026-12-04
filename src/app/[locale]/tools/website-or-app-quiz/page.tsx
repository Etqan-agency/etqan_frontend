import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InnerPage from "@/components/detail/InnerPage";
import Breadcrumbs from "@/components/detail/Breadcrumbs";
import WebsiteOrAppQuiz from "@/components/tools/WebsiteOrAppQuiz";
import { absoluteUrl, jsonLd, pageMetadata } from "@/lib/seo";
import { isLocale, localePath, type Locale } from "@/i18n/config";
import { getCopy } from "@/i18n";

export const revalidate = 60;

const PATH = "/tools/website-or-app-quiz";
type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const q = (await getCopy(locale)).tools.quiz;
  return pageMetadata({ locale, path: PATH, title: q.metaTitle, description: q.metaDescription, absoluteTitle: true });
}

export default async function QuizPage({ params }: Params) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const t = await getCopy(locale);
  const q = t.tools.quiz;
  const schema = {
    "@type": "WebApplication",
    name: q.h1,
    url: absoluteUrl(locale, PATH),
    description: q.metaDescription,
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  return (
    <InnerPage locale={locale} path={PATH}>
      <section className="px-6 pb-12 pt-16 md:px-10 md:pt-24">
        <div className="mx-auto max-w-[1520px]">
          <Breadcrumbs
            items={[
              { name: t.detail.home, href: localePath(locale, "/") },
              { name: t.tools.hub.eyebrow, href: localePath(locale, "/tools") },
              { name: q.eyebrow, href: localePath(locale, PATH) },
            ]}
          />
          <h1 className="mt-12 max-w-5xl text-5xl font-medium leading-[0.95] tracking-[-0.04em] md:text-7xl">{q.h1}</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{q.intro}</p>
        </div>
      </section>
      <section className="border-t border-border px-6 py-14 md:px-10 md:py-20">
        <div className="mx-auto max-w-3xl">
          <WebsiteOrAppQuiz t={q} locale={locale} currency="USD" />
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </InnerPage>
  );
}

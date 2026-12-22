import Link from "next/link";
import InnerPage from "./InnerPage";
import Breadcrumbs from "./Breadcrumbs";
import Faqs from "./Faqs";
import SolutionCards from "./SolutionCards";
import { getSite } from "@/lib/api";
import { SOLUTIONS_PARENT, SOLUTIONS_UI, solutionPath, type Solution } from "@/lib/solutions";
import { absoluteUrl, jsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { localePath, type Locale } from "@/i18n/config";
import { getCopy } from "@/i18n";

const section = "border-t border-border px-6 py-20 md:px-10 md:py-28";
const grid = "mx-auto grid max-w-[1520px] gap-10 md:grid-cols-12 md:gap-12";
const h2 = "text-3xl font-medium leading-[1.1] tracking-[-0.03em] md:text-5xl";

/** A dedicated sales page for one kind of system. Copy comes from lib/solutions.ts. */
export default async function SolutionPage({ solution, locale }: { solution: Solution; locale: Locale }) {
  const c = solution.copy[locale];
  const ui = SOLUTIONS_UI[locale];
  const path = solutionPath(solution.slug);
  const [d, site] = await Promise.all([getCopy(locale).then((t) => t.detail), getSite(locale)]);
  const p = (x: string) => localePath(locale, x);
  const whatsapp = `${site.contact.whatsapp}?text=${encodeURIComponent(c.whatsappText)}`;

  const schema = {
    "@type": "Service",
    "@id": `${absoluteUrl(locale, path)}#service`,
    name: c.h1,
    alternateName: c.name,
    description: c.answer,
    serviceType: c.name,
    url: absoluteUrl(locale, path),
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: ["Egypt", "Saudi Arabia", "United Arab Emirates"].map((name) => ({ "@type": "Country", name })),
    availableLanguage: ["en", "ar"],
    inLanguage: locale,
  };

  const actions = (
    <div className="mt-10 flex flex-wrap gap-4 text-[11px] font-bold tracking-widest">
      <a href="#contact" data-cta="solution_contact" className="rounded-full bg-foreground px-7 py-4 text-white transition-colors hover:bg-primary">{ui.talk}</a>
      <a href={whatsapp} target="_blank" rel="noreferrer" data-cta="solution_whatsapp" className="rounded-full border border-foreground px-7 py-4 transition-colors hover:border-primary hover:text-primary">{ui.ask}</a>
    </div>
  );

  return (
    <InnerPage locale={locale} path={path} defaultService={SOLUTIONS_PARENT}>
      <section className="px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
        <div className="mx-auto max-w-[1520px]">
          <Breadcrumbs items={[{ name: d.home, href: p("/") }, { name: d.services, href: p("/services") }, { name: c.name, href: p(path) }]} />
          <h1 className="mt-12 max-w-5xl text-4xl font-medium leading-[1.05] tracking-[-0.04em] md:text-7xl">{c.h1}</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{c.answer}</p>
          {actions}
        </div>
      </section>

      <section className={section}>
        <div className={grid}>
          <h2 className={`${h2} md:col-span-4`}>{c.signs.heading}</h2>
          <ul className="md:col-span-8">
            {c.signs.items.map((s) => (
              <li key={s} className="border-t border-border py-5 text-lg leading-relaxed last:border-b md:text-xl">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-[1520px]">
          <h2 className={h2}>{c.modules.heading}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{c.modules.intro}</p>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {c.modules.items.map((m) => (
              <li key={m.title} className="bg-background p-8">
                <h3 className="text-xl font-medium tracking-[-0.02em] md:text-2xl">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{m.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className={grid}>
          <h2 className={`${h2} md:col-span-4`}>{c.example.heading}</h2>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed md:col-span-8 md:text-xl">
            {c.example.text.map((t) => <p key={t}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-[1520px]">
          <h2 className={h2}>{c.compare.heading}</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{c.compare.intro}</p>
          {/* Focusable so keyboard users can scroll it sideways on small screens. */}
          <div className="mt-10 overflow-x-auto" tabIndex={0} role="region" aria-label={c.compare.heading}>
            <table className="w-full min-w-[640px] border-collapse text-start">
              <thead>
                <tr>{c.compare.columns.map((x) => <th key={x} scope="col" className="border-b border-foreground py-4 pe-6 text-start font-medium">{x}</th>)}</tr>
              </thead>
              <tbody>
                {c.compare.rows.map(([label, a, b]) => (
                  <tr key={label} className="align-top leading-relaxed">
                    <th scope="row" className="w-1/5 border-b border-border py-5 pe-6 text-start font-medium">{label}</th>
                    <td className="w-2/5 border-b border-border py-5 pe-6 text-muted">{a}</td>
                    <td className="w-2/5 border-b border-border py-5 pe-6">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={grid}>
          <h2 className={`${h2} md:col-span-4`}>{c.notFit.heading}</h2>
          <ul className="md:col-span-8">
            {c.notFit.items.map((s) => (
              <li key={s} className="border-t border-border py-5 text-lg leading-relaxed last:border-b">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={section}>
        <div className="mx-auto max-w-[1520px]">
          <h2 className={h2}>{c.start.heading}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.start.items.map((s, i) => (
              <li key={s.title} className="border-t border-foreground pt-6">
                <span aria-hidden className="text-sm font-medium text-primary">{i + 1}</span>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          {actions}
        </div>
      </section>

      <section className={section}>
        <div className={grid}>
          <h2 className={`${h2} md:col-span-4`}>{ui.proofHeading}</h2>
          <div className="max-w-3xl md:col-span-8">
            <p className="text-lg leading-relaxed md:text-xl">{ui.proof}</p>
            <Link href={p("/projects/etqan-tutor")} className="mt-6 inline-block font-medium text-primary underline-offset-4 hover:underline">{ui.proofCta}</Link>
          </div>
        </div>
      </section>

      <Faqs heading={d.faqs} faqs={c.faqs} />

      <section className={section}>
        <div className={grid}>
          <h2 className={`${h2} md:col-span-4`}>{ui.reading}</h2>
          <ul className="md:col-span-8">
            {[...c.reading, { label: ui.overview, path: `/services/${SOLUTIONS_PARENT}` }].map((r) => (
              <li key={r.path} className="border-t border-border last:border-b">
                <Link href={p(r.path)} className="block py-5 text-lg font-medium transition-colors hover:text-primary md:text-xl">{r.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SolutionCards locale={locale} heading={ui.related} exclude={solution.slug} />

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
    </InnerPage>
  );
}

import Link from "next/link";
import { SOLUTIONS, solutionPath, type SolutionSlug } from "@/lib/solutions";
import { localePath, type Locale } from "@/i18n/config";

/** Link cards to the dedicated system pages (ERP, CRM, inventory, integration). */
export default function SolutionCards({ locale, heading, intro, exclude }: { locale: Locale; heading: string; intro?: string; exclude?: SolutionSlug }) {
  const items = SOLUTIONS.filter((s) => s.slug !== exclude);
  return (
    <section className="border-t border-border px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1520px]">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] md:text-6xl">{heading}</h2>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        <ul className={`mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border ${items.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
          {items.map((s) => {
            const c = s.copy[locale];
            return (
              <li key={s.slug} className="bg-background">
                <Link href={localePath(locale, solutionPath(s.slug))} className="group flex h-full flex-col p-8 transition-colors duration-500 hover:bg-navy hover:text-white">
                  <h3 className="text-2xl font-medium leading-tight tracking-[-0.03em]">{c.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">{c.card}</p>
                  <span aria-hidden className="mt-auto inline-block self-start pt-8 text-xl text-primary group-hover:text-accent rtl:-scale-x-100">→</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

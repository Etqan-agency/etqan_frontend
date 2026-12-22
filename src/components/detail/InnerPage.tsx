import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getServices, getSite } from "@/lib/api";
import { getNav } from "@/lib/nav";
import type { Locale } from "@/i18n/config";
import { getCopy } from "@/i18n";

/**
 * Chrome shared by every inner page: navigation, an optional contact section (kept on service and
 * project pages because that's where buying decisions happen), and the footer.
 */
export default async function InnerPage({
  locale, path, children, withContact = true, locales, defaultService,
}: {
  locale: Locale; path: string; children: React.ReactNode; withContact?: boolean;
  /** Languages this page exists in (default: all), so the language switch never leads to a 404. */
  locales?: readonly Locale[];
  /** Service slug preselected in the contact form. */
  defaultService?: string;
}) {
  const t = await getCopy(locale);
  const [site, services, nav] = await Promise.all([getSite(locale), getServices(locale), getNav(locale, path, locales)]);

  return (
    <>
      <Navbar contact={site.contact} t={t.nav} {...nav} />
      <main id="main" tabIndex={-1} className="pt-20">
        {children}
        {withContact && <Contact contact={site.contact} services={services.map((s) => ({ slug: s.slug, title: s.title }))} t={t.contact} form={t.form} defaultService={defaultService} />}
      </main>
      <Footer contact={site.contact} services={services} t={t.footer} nav={nav.links} locale={locale} />
    </>
  );
}

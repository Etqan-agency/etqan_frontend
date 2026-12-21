import type { Contact } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const ORG_ID = `${SITE_URL}/#organization`;

/**
 * Sitewide entity data (Organization + ProfessionalService + WebSite). No WebPage node here: this renders on
 * every page, so each page describes itself (the home page adds its own WebPage, inner pages their own types).
 * Only facts shown on the site belong here — no ratings, founding year or legal name until verified.
 */
/** `description`: the page language's official one-line entity statement (dictionary `meta.entity`). */
export default function StructuredData({ contact, description }: { contact: Contact; description: string }) {
  const graph = [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
      alternateName: ["ETQAN++", "إتقان", "Etqan", "etqanpp"],
      url: SITE_URL,
      logo: `${SITE_URL}/brand/etqan-logo.png`,
      description,
      email: contact.email,
      telephone: contact.phone.replace(/\s/g, ""),
      sameAs: contact.socials.map((s) => s.href),
      // The services ETQAN offers, ERP/CRM first (docs/seo-geo/20 §2.2). AI is a capability inside them, not a line here.
      knowsAbout: [
        "Custom ERP systems", "Custom CRM systems", "Inventory and sales systems", "WhatsApp Business Platform integration",
        "Online store and inventory integration", "API integrations", "Business process automation",
        "Web application development", "Mobile app development", "Arabic and RTL user interfaces", "Academy management software",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/brand/etqan-logo.png`,
      parentOrganization: { "@id": ORG_ID },
      email: contact.email,
      telephone: contact.phone.replace(/\s/g, ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: "6th of October City",
        addressRegion: "Giza",
        addressCountry: "EG",
      },
      areaServed: [
        { "@type": "Country", name: "Egypt" },
        { "@type": "Country", name: "Saudi Arabia" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      availableLanguage: ["en", "ar"],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "09:00",
        closes: "18:00",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": ORG_ID },
      inLanguage: ["en", "ar"],
    },
  ];

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: every value is our own content, and "<" is escaped below.
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }}
    />
  );
}

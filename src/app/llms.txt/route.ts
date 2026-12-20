import { SITE_URL } from "@/lib/site";

// A short, factual summary for AI assistants (https://llmstxt.org). The middleware skips paths with a dot,
// so this is served at /llms.txt as-is. Facts only: no prices, client claims or superlatives.
export const dynamic = "force-static";

const BODY = `# ETQAN (إتقان)

> ETQAN is a software development company based in Egypt (6th of October City, Giza), serving businesses in Egypt and the Gulf. It designs and builds custom software, business systems and web and mobile apps, in Arabic and English.

## Services

- Custom software development, including ERP and CRM business systems built around how a company works
- Integrations: online stores, inventory, WhatsApp and third-party APIs
- Business process automation
- Web development
- Mobile app development (iOS and Android)
- SaaS products

## Product

- Etqan Tutor: a platform for running online Quran academies (students, teachers, live lessons, payments and parent reports): ${SITE_URL}/projects/etqan-tutor

## Key pages

- Home (English): ${SITE_URL}/
- Home (Arabic): ${SITE_URL}/ar
- Services: ${SITE_URL}/services
- Custom software development: ${SITE_URL}/services/custom-software-development
- Projects: ${SITE_URL}/projects
- Blog: ${SITE_URL}/blog
- Blog (Arabic): ${SITE_URL}/ar/blog
- Contact: ${SITE_URL}/contact
`;

export function GET() {
  return new Response(BODY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

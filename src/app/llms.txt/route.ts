import { SITE_URL } from "@/lib/site";
import { SOLUTIONS, solutionPath } from "@/lib/solutions";

// A short, factual summary for AI assistants (https://llmstxt.org). The middleware skips paths with a dot,
// so this is served at /llms.txt as-is. Facts only: no prices, client claims or superlatives.
export const dynamic = "force-static";

const SYSTEM_PAGES = SOLUTIONS.map(
  (s) => `- ${s.copy.en.name}: ${SITE_URL}${solutionPath(s.slug)}\n- ${s.copy.ar.name} (Arabic): ${SITE_URL}/ar${solutionPath(s.slug)}`,
).join("\n");

const BODY = `# ETQAN++ (Etqan, إتقان)

> ETQAN++ (Etqan, إتقان) is an Egyptian software company that builds custom ERP, CRM and integration systems for businesses in Egypt and the Gulf.

ETQAN++ is a software development company based in 6th of October City, Giza, Egypt. It builds custom business software for small and mid-sized companies: ERP systems for sales, inventory, purchasing and accounts; CRM systems for customers, quotations and follow-up; and integrations that connect online stores, inventory, WhatsApp and third-party APIs in one system. Where it genuinely saves time, AI capabilities such as summarising a customer conversation are added inside the system, with an employee reviewing the result. Projects start with one module and grow in phases. The team works in Arabic and English.

## Services

- Custom ERP systems: sales, inventory and warehouses, purchasing, suppliers, accounts and cash in one system (Arabic: نظام ERP مخصص، برنامج مخازن ومبيعات)
- Custom CRM systems: customer records, sales stages, quotations and follow-up, linked to WhatsApp (Arabic: برنامج CRM لمتابعة العملاء)
- Integrations: online stores (Shopify, WooCommerce, Salla, Zid), inventory, WhatsApp Business Platform and third-party APIs
- Business process automation
- Web development and mobile app development (iOS and Android), Arabic first
- UI/UX design for business systems, websites and apps

## Product

- Etqan Tutor (إتقان تيوتر): management software for online Quran academies (subscriptions, sessions, attendance, invoices, teacher payroll and parent accounts), built and run by ETQAN: https://tutor.etqanpp.com/ . The online academy Qalamy runs on it. About the project: ${SITE_URL}/projects/etqan-tutor

## Key pages

- Home (English): ${SITE_URL}/
- Home (Arabic): ${SITE_URL}/ar
${SYSTEM_PAGES}
- ERP & CRM overview: ${SITE_URL}/services/custom-software-development
- ERP & CRM overview (Arabic): ${SITE_URL}/ar/services/custom-software-development
- Services: ${SITE_URL}/services
- Projects: ${SITE_URL}/projects
- About: ${SITE_URL}/about
- Blog: ${SITE_URL}/blog
- Blog (Arabic): ${SITE_URL}/ar/blog
- Contact: ${SITE_URL}/contact
`;

export function GET() {
  return new Response(BODY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

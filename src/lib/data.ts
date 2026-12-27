import type { TimelineItem } from "@/components/TimelineLayout";
import type { Locale } from "@/i18n/config";

/*
 * Fallback content. The live site reads the same shapes from the Django API
 * (see src/lib/api.ts); these values are used whenever the API is unreachable.
 */

export type Contact = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  socials: { label: string; href: string }[];
};
/** `heroTitle`: the dashboard's hero title (Settings); unset means "use the UI copy". */
export type SiteContent = { badge: string; heroTitle?: string; subtitle: string; about: string; contact: Contact };
export type Seo = { metaTitle?: string; metaDescription?: string; ogImage?: string; noindex?: boolean; canonicalUrl?: string };
export type GalleryImage = { src: string; width: number; height: number; alt: string };
export type Service = {
  id: string; slug: string; title: string; description: string; tags: string[];
  /** Full page copy, paragraphs separated by blank lines. */
  longDescription?: string;
  seo?: Seo;
  updatedAt?: string;
};
export type Result = { value: string; label: string; source?: string };
export type Testimonial = { quote: string; author: string; role?: string; avatar?: string };
export type Faq = { question: string; answer: string };
export type Project = {
  id: string;
  title: string;
  category: string;
  platform: string;
  /** Absent for team projects without approved screenshots — a branded card is shown instead. */
  image?: { src: string; width: number; height: number };
  summary: string;
  features: string[];
  scope: string[];
  liveUrl?: string;
  /** Slugs of the services this project demonstrates. */
  services?: string[];
  // Case-study detail — rendered only when filled in (never invented).
  challenge?: string;
  solution?: string;
  architecture?: string;
  results?: Result[];
  testimonial?: Testimonial | null;
  industry?: string;
  country?: string;
  year?: number | null;
  duration?: string;
  seo?: Seo;
  /** "etqan" = ETQAN company project; "team" = built by our team before ETQAN (never presented as client work). */
  ownership?: "etqan" | "team";
  /** What ETQAN / our team member actually did. */
  contribution?: string;
  technologies?: string[];
  playStoreUrl?: string;
  appStoreUrl?: string;
  /** Screenshots shown on the project page. */
  gallery?: GalleryImage[];
  featured?: boolean;
  updatedAt?: string;
};

export const whatsappLink = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

export const SITE: SiteContent = {
  badge: "ETQAN++ · Software company in Egypt",
  subtitle:
    "ETQAN builds custom ERP and CRM systems for companies in Egypt: sales, inventory, purchasing, accounts and customer follow-up in one system, connected to your online store and WhatsApp. We start with one module and grow it in phases.",
  about:
    "Etqan means mastery, and it is how we build. We are a software company in 6th of October City, Giza, building custom ERP and CRM systems, store, inventory and WhatsApp integrations, and the web and mobile apps around them, from the first session to long-term support.",
  contact: {
    email: "admin@etqanpp.com",
    phone: "+20 150 585 8198",
    whatsapp: whatsappLink("+20 150 585 8198"),
    address: "6th October, Giza, Egypt",
    // Official profiles; the dashboard's Settings → Social links override these when set.
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/etqanpp/" },
      { label: "Instagram", href: "https://www.instagram.com/etqan_plusplus1" },
      { label: "Facebook", href: "https://www.facebook.com/share/1Dbejimf3F/" },
    ],
  },
};

export const SERVICES: Service[] = [
  {
    id: "01",
    title: "Custom ERP & CRM Systems",
    description: "Custom ERP and CRM systems built around how your company works: sales, inventory, purchasing, accounts and customer follow-up, connected to your store and WhatsApp.",
    tags: ["Custom ERP", "Custom CRM", "Inventory & sales", "Store & WhatsApp integration", "Automation", "Reports & permissions"],
    slug: "custom-software-development",
    longDescription: "ETQAN is a software company in 6th of October City, Giza, that builds custom ERP and CRM systems for companies in Egypt: ERP systems for sales, inventory, purchasing and accounts, CRM systems for following up customers and quotations, and integrations that connect your online store to your inventory and WhatsApp. The system is built around how your company actually works. We start with the part that matters most and grow it in phases.\n\nYou need a custom system when spreadsheets and scattered tools start slowing you down: the same data in several places, stock that does not match sales, customers lost between chats, and reports that take days to prepare. If an off-the-shelf product covers most of what you need, we will tell you so. Custom software makes sense when the way you work is what sets you apart and ready-made templates do not fit it.\n\nERP systems for running the business: one system for sales and quotations, inventory across multiple warehouses, purchasing and suppliers, and accounts, expenses and cash, with permissions for each employee and a dashboard that shows the owner today's numbers. You can start with one module, such as an inventory and sales system, and add the rest when you need them.\n\nCRM systems for customers and sales: one record per customer, clear sales stages, quotations, tasks and follow-up reminders, and reports on where every deal stands. The CRM can connect to WhatsApp through the WhatsApp Business Platform via one of its providers, so customer conversations stay linked to their records instead of getting lost on staff phones.\n\nStore, inventory and WhatsApp integration: orders from the website, WhatsApp and the branch collected in one system, stock updated with every sale, and order confirmations and status updates sent to the customer on WhatsApp. We connect platforms such as Shopify, WooCommerce, Salla and Zid through their official APIs, and shipping companies where they allow it.\n\nIntegrations and automation: we connect the system to the tools you already use, such as payment gateways, email and website forms, and automate repetitive work like data entry, recurring reports and notifications. Where it genuinely helps, we add AI capabilities inside the system, such as summarising a customer conversation or sorting incoming messages, with an employee reviewing the result and making the decision.\n\nHow we work: we start with a session to understand and document your operations, agree the scope of the first phase, design screens you can try before any code is written, and build in short phases that you test with real data. Then we move your data from your current spreadsheets, train your team and keep supporting and improving the system after launch.\n\nTechnology: fast web interfaces in Next.js and React that work on desktop and mobile, a back end in Django or Node.js, a PostgreSQL database, and cloud hosting with backups and an activity log that shows who did what and when. The system supports Arabic and English with a proper right-to-left interface.\n\nWhat drives timeline and cost: the number of modules, the number of integrations with other systems, how much data needs to be moved, and the number of branches and users. That is why we agree the scope with you first, propose a clear first phase, and plan the next phases around what your business needs.",
  },
  {
    id: "02",
    title: "Web Development",
    description: "Company websites, online stores and customer portals, Arabic first and fast, that can connect to your ERP, CRM or inventory system when you need it.",
    tags: ["Next.js & React", "E-commerce", "CMS"],
    slug: "web-development",
    longDescription: "ETQAN builds company websites, online stores, web platforms and dashboards for businesses in Egypt and the Gulf, using modern technology such as Next.js and React. Every site we build is fast and secure, supports Arabic and English with a proper right-to-left design, and comes with a content management system your team can use without a developer.\n\nWhat we build: a company website that explains your services and collects enquiries, an online store with a catalogue, cart and online payment, a web platform or customer portal with accounts and permissions, and internal dashboards for managing data and orders.\n\nArabic first: we design the Arabic version as the foundation, not as a translation, with clear Arabic fonts, a right-to-left layout and copy that reads naturally, plus a linked English version for search engines.\n\nPerformance and SEO: clean URLs, structured data, a title and description for every page, good load times on mobile networks, and a sitemap that updates itself. We also set up analytics and conversion tracking so you can see which pages bring you customers.\n\nContent management: a simple dashboard where your team adds pages, articles, products and images and edits the search titles and descriptions, in Arabic and English.\n\nIf what you really need is a system to manage orders, inventory or customers rather than a website, our custom software service is the better fit, and it can be connected to your website later.\n\nWhat drives timeline and cost: the number and type of pages, the languages, features such as payment and accounts, integrations with other systems, and moving your existing content. We agree the scope with you first, build in clear phases, and keep supporting and updating the site after launch.",
  },
  {
    id: "03",
    title: "Mobile App Development",
    description: "iOS and Android apps from one codebase, Arabic first and connected to your system and dashboard, from the first screens to the store launch.",
    tags: ["iOS & Android", "Flutter", "React Native"],
    slug: "mobile-app-development",
    longDescription: "We build iOS and Android apps from a single codebase with Flutter or React Native, so you launch on both stores and maintain one product instead of two. We handle the whole journey: user experience design, the app itself, the back end and dashboard that run it, and publishing on the App Store and Google Play.\n\nWhen you need an app: when your customers use your service often, when you need instant notifications, or when some features must work offline. If usage is occasional, a fast website or a web app (PWA) may be enough, and we will tell you so before we start.\n\nWhat the app includes: sign-in and accounts, notifications, local storage, deep links, image and file uploads, and in-app payment where needed, connected to your system or dashboard through APIs.\n\nArabic first: right-to-left interfaces, clear Arabic fonts and English support from day one, so you do not need a redesign when you expand into a new market.\n\nFlutter or React Native: both build one app for both platforms. We choose between them based on the kind of app, the features it needs and how it will grow after launch, and we explain the choice.\n\nLaunch and after: we prepare the store accounts, the store listing and the review requirements, then monitor performance and crashes and ship updates.\n\nWhat drives timeline and cost: the number of screens and features, the back end and dashboard, and integrations with other systems. We agree the scope with you first, start with a focused first version and add features in phases.",
  },
  {
    id: "04",
    title: "UI/UX & Branding",
    description: "Arabic-first interfaces for business systems, websites and apps, plus visual identities and design systems your developers can build from.",
    tags: ["Brand Identity", "UI/UX", "Design Systems"],
    slug: "ui-ux-design-branding",
    longDescription: "ETQAN designs interfaces for websites, apps and business systems, and visual identities for companies, Arabic first. The goal is a product that is easy to use and a brand that is easy to remember, both based on how your customers actually behave rather than on taste alone.\n\nUser experience and interface design: we start by understanding your users and their journey, map the screens, build an interactive prototype you can try before any code is written, and hand over a final design ready for development.\n\nArabic done properly: a right-to-left layout, readable Arabic fonts, and numbers and text that display correctly, not a mirrored copy of the English design.\n\nDashboards and business systems: we design the screens of internal systems such as ERP and CRM so staff find what they need quickly, with clear tables, filters, short input forms and understandable permissions.\n\nVisual identity: logo, colours, typography, visual language and a guide for using them, so your brand looks consistent across your website, app and social channels.\n\nDesign systems: reusable components and clear rules for colour, spacing and type, so your product stays consistent as it grows and is easy for developers to build.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "original-software",
    ownership: "etqan",
    title: "Original Software",
    category: "UI/UX Design · Web Development · E-commerce",
    platform: "Web",
    image: { src: "/images/work/original-software.webp", width: 2200, height: 1240 },
    summary: "An Arabic-first online store for genuine software licences, serving companies, banks and government institutions.",
    industry: "E-commerce · Software licensing",
    country: "Iraq",
    challenge: "Individuals, companies, banks and government departments in Iraq need genuine software licences they can pay for locally and receive straight away.",
    solution: "An online store for genuine software licences in Iraq and the region: Arabic first, with English and Kurdish, prices in Iraqi dinar, secure checkout and digital delivery, all run from a full admin dashboard.\n\nLicences come from more than twenty software companies. Customers pay locally with Zain Cash, FIB, Visa or Mastercard, activate with the original licence code and download from the official site.",
    features: [
      "Full Arabic (RTL) storefront with a premium dark-and-gold identity",
      "Product catalogue, offers, wishlist and cart",
      "Simple three-step flow to buy, download and activate original software",
    ],
    scope: ["UI/UX Design", "Web Development", "E-commerce"],
    contribution: "Designed and built end to end by ETQAN: brand-led UI/UX, the Arabic RTL storefront, catalogue, offers, wishlist, cart and the buy-download-activate flow.",
  },
  {
    id: "etqan-tutor",
    ownership: "etqan",
    title: "Etqan Tutor",
    category: "Web Platform · Education · SaaS",
    platform: "Web",
    image: { src: "/images/work/etqan-tutor.webp", width: 1600, height: 893 },
    liveUrl: "https://tutor.etqanpp.com/en/",
    gallery: [
      { src: "/images/work/etqan-tutor-quran.webp", width: 1600, height: 879, alt: "Etqan Tutor: levels linked to surahs and verse ranges" },
    ],
    summary:
      "A Quran academy platform that runs a whole online school — students, teachers, live lessons, payments and parents. Curriculum levels can link to surahs and verse ranges.",
    industry: "Education · Quran academies",
    challenge: "An online Quran school juggles students, teachers, live lessons, payments and parents who want to see progress.",
    solution: "Etqan Tutor runs all of it in one platform: subscriptions that generate the sessions, attendance for students and teachers, family invoicing and teacher payroll, and a curriculum that, when switched on, links levels to surahs and verse ranges.\n\nIt works on the web and installs on phones and computers without an app store, in Arabic and English, with four portals: office, teacher, parent and student. All 114 surahs are built in, and every academy gets its own separate data space.",
    features: [
      "Subscriptions that generate recurring sessions, with optional make-ups and trial lessons",
      "Attendance for students and teachers, with absence alerts to parents",
      "Family invoices, with optional online payment through Stripe or PayPal",
      "Teacher payroll worked out from the sessions taught",
      "Optional curriculum: levels linked to surahs and verse ranges, homework and certificates",
      "Four portals: office, teacher, parent and student — Arabic and English",
    ],
    scope: ["Web Platform", "SaaS", "Education"],
    technologies: ["Next.js", "Django", "PostgreSQL", "Stripe", "PayPal", "PWA"],
    contribution:
      "An ETQAN product, founded and built by ETQAN's founder on Next.js and Django: curriculum topics can link to a surah and verse range across all 114 surahs, with a separate data space for every academy.",
  },
  {
    id: "qalamy-academy",
    ownership: "etqan",
    title: "Qalamy Academy",
    category: "Web Platform · Education",
    platform: "Web",
    image: { src: "/images/work/qalamy-academy.webp", width: 1600, height: 893 },
    liveUrl: "https://qalami.tutor.etqanpp.com/",
    summary:
      "An online Quran and Arabic academy with live one-to-one lessons in tajweed, memorisation and Arabic for children and adults, running on Etqan Tutor.",
    industry: "Education · Quran & Arabic",
    challenge: "Families want their children, and themselves, to learn the Quran and Arabic with a dedicated teacher, at times that fit their week.",
    solution: "Qalamy is an online Quran and Arabic academy running on Etqan Tutor: live one-to-one lessons in tajweed, Quran memorisation and Arabic for children from age five and for adults.\n\nStudents choose a male or female teacher and a time that suits them. Families get 20% off when two or more members join, there is an intensive Ramadan programme with daily lessons after Taraweeh, and every student can start with a free trial lesson, with a reply within one working day.",
    features: [
      "Live one-to-one video lessons, at a time the student picks",
      "Tajweed, Quran memorisation and Arabic",
      "Choice of a male or female teacher",
      "Family discount when two or more members join",
      "A free trial lesson",
    ],
    scope: ["Web Platform", "Education"],
    technologies: ["Etqan Tutor", "Next.js", "Django"],
    contribution: "Runs on Etqan Tutor, the academy platform built by ETQAN, in Arabic and English.",
  },
  {
    id: "tazakka",
    ownership: "team",
    title: "Tazakka",
    category: "Mobile App · React Native",
    platform: "iOS & Android",
    image: { src: "/images/work/tazakka.webp", width: 418, height: 436 },
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.tazkiahapp",
    gallery: [
      { src: "/images/work/tazakka-screen-1.webp", width: 890, height: 1616, alt: "Tazakka — accurate prayer times so you never miss Fajr" },
      { src: "/images/work/tazakka-screen-2.webp", width: 892, height: 1612, alt: "Tazakka — a tree that grows when you wake up for prayer" },
      { src: "/images/work/tazakka-screen-3.webp", width: 886, height: 1598, alt: "Tazakka — worship content: articles, audio and video" },
    ],
    summary:
      "An Islamic mobile app that helps people wake up for Fajr prayer and stay consistent with daily worship through reminders, motivational content, challenges and step counting.",
    industry: "Faith & lifestyle",
    challenge: "Waking up for Fajr and keeping every prayer on time is hard to sustain day after day.",
    solution: "Tazakka is an Islamic companion app built in React Native: prayer times from your local time with a live countdown to the next prayer, a Fajr alarm and prayer reminders, and a score and streak for every prayer, from 7 days to a year.\n\nA prayer-by-prayer history grid shows consistency over time, alongside motivational content and step counting. It is on Google Play as “Tazakka: Fajr Alarm & Prayers”, in Arabic and English.",
    features: [
      "Personalised prayer and Fajr wake-up reminders with push notifications",
      "Motivational content and interactive worship challenges",
      "Step counting",
      "Multilingual interface",
      "Deep linking into app content",
      "Fast local storage and smooth animations",
    ],
    scope: ["Mobile App", "Performance", "Animations"],
    technologies: ["React Native", "SWR", "Reanimated", "MMKV", "i18n", "Push Notifications"],
    results: [
      { value: "100K+", label: "downloads", source: "Google Play listing" },
      { value: "60,000+", label: "active users", source: "Google Play Console" },
    ],
    contribution:
      "Built by ETQAN's founder as a React Native engineer before founding ETQAN: app architecture, performance optimisation, smooth animations, multilingual support, push notifications, MMKV local storage, deep linking and data fetching with SWR.",
  },
  {
    id: "hawadeet",
    ownership: "team",
    title: "Hawadeet",
    category: "Mobile App · React Native · Expo",
    platform: "iOS & Android",
    image: { src: "/images/work/hawadeet.webp", width: 660, height: 862 },
    summary:
      "A social platform for Arabic-speaking users to post, like, comment and share content, with a culturally localised experience and smooth media handling.",
    industry: "Social media · Storytelling",
    challenge: "Storytelling is usually a solo act. Hawadeet makes it a shared one for Arabic speakers.",
    solution: "A social app where Arabic speakers write stories together, one segment each: start a story and let others add the next part, with likes, comments and chat.\n\nBuilt in React Native and Expo with React Query, deep linking and lighter media loading, and published by TechYAM on the App Store (iPhone, iPad and Apple-silicon Macs, iOS 15.1 or later) and on Google Play.",
    features: [
      "Feed with posts, likes, comments and shares",
      "Media upload and smooth media handling",
      "Deep links into posts and profiles",
      "iOS and Android from one codebase",
    ],
    scope: ["Mobile App", "Media", "Performance"],
    technologies: ["React Native", "Expo", "React Query", "Deep Linking"],
    contribution:
      "Built by ETQAN's founder as a React Native engineer before founding ETQAN: cross-platform development with Expo, data fetching with React Query, deep linking, media handling and performance optimisation for iOS and Android.",
  },
  {
    id: "ds-mate",
    ownership: "team",
    title: "DS Mate",
    category: "Web Platform · Automation · Integrations",
    platform: "Web",
    image: { src: "/images/work/ds-mate.webp", width: 2200, height: 1231 },
    summary: "A dropshipping automation platform that connects e-commerce stores with suppliers and automates orders at scale.",
    industry: "E-commerce · Dropshipping",
    country: "United Kingdom",
    challenge: "Selling on several marketplaces at once means oversells, orders copied by hand and “where is my order?” tickets.",
    solution: "DS-Mate, built for Almdrasa, a UK company, connects stores on Shopify, Amazon, eBay, TikTok Shop, Walmart, Shein, Temu, WooCommerce and AliExpress to suppliers such as AliExpress and Alibaba, and fulfils orders automatically.\n\nAuto-fulfilment waits six hours by default before paying the supplier, so early cancellations cost nothing. Products are edited once and published to every store, profit reports already take out supplier costs and marketplace fees, and virtual assistants get their own logins with every action in an audit log.",
    features: [
      "Store and supplier integrations in one dashboard",
      "Automation workflows for orders and tracking",
      "Admin panels and operational dashboards",
      "Complex data flows across external APIs",
    ],
    scope: ["Full-stack", "Dashboards", "Automation"],
    technologies: ["Next.js", "React", "Node.js"],
    contribution:
      "Built by ETQAN's founder as a full-stack engineer before founding ETQAN: frontend architecture, dashboards and admin panels, automation workflows, API integrations and complex data flows, with a focus on performance and usability.",
  },
  {
    id: "teslla-study",
    ownership: "team",
    title: "Teslla Study",
    category: "Website · Education",
    platform: "Web",
    image: { src: "/images/work/teslla-study.webp", width: 1600, height: 894 },
    liveUrl: "https://tesllastudy.com/",
    summary:
      "A bilingual Arabic and English site that guides Arab students applying to universities in Türkiye, from shortlist to visa.",
    industry: "Education · Study abroad",
    country: "Türkiye",
    challenge: "Studying in Türkiye from abroad means shortlists, applications and a visa.",
    solution: "Teslla Study is a bilingual Arabic and English site that walks Arab students heading for a bachelor’s, master’s or PhD through all of it in five steps: choose, documents, apply, accept, arrive.\n\nThe team reviews certificates, handles translations and attestations, submits applications on the university portals and guides students on visas, residence permits and housing. Five partner universities in Istanbul, from Işık (1996) to Fenerbahçe (2016), and a free consultation in Arabic on WhatsApp.",
    features: [
      "Five steps: choose, documents, apply, accept, arrive",
      "Certificate review, translations and attestations",
      "Guidance on visas, residence permits and housing",
      "Partner universities in Istanbul",
      "A free consultation form, in Arabic",
    ],
    scope: ["Web Development", "Bilingual"],
    technologies: ["Arabic RTL", "English LTR"],
    contribution: "Built by ETQAN's founder: the bilingual site, right to left and left to right, with the consultation form.",
  },
  {
    id: "agentopia",
    ownership: "team",
    title: "Agentopia",
    category: "AI · Web App",
    platform: "Web",
    image: { src: "/images/work/agentopia.webp", width: 1600, height: 891 },
    liveUrl: "https://agentopia-ai.vercel.app/",
    summary:
      "Turns AI agents into a company: hire AI employees, give them an office, hand the manager a task and review the work before it counts.",
    industry: "AI · Developer tools",
    challenge: "AI agents are easy to start and hard to keep track of.",
    solution: "Agentopia turns them into a company: hire AI employees from six role templates, give them an office, hand the manager a task and review the work before it counts. Every employee has an editable eleven-field prompt, versioned with rollback, and shell commands, network access and file edits wait for your approval.\n\nA live office view shows who is working, waiting or blocked. It is a web app plus a local runner on your computer, signed in to your own Claude Code or OpenAI Codex CLI. Your tokens are never stored, and nothing runs on a model until you connect one.",
    features: [
      "Six role templates: manager, frontend, backend, UI/UX, QA and research",
      "Editable, versioned prompts for every AI employee, with rollback",
      "The AI manager plans the work and hands subtasks to specialists",
      "Shell commands, network access and file edits wait for approval",
      "A live office view of who is working, waiting or blocked",
    ],
    scope: ["AI", "Web App"],
    technologies: ["Next.js", "Claude Code", "OpenAI Codex"],
    contribution: "Built by ETQAN's founder: a Next.js app with a local runner that works on the user's own Claude Code or Codex sign-in, without storing their tokens.",
  },
  {
    id: "lmfoundry",
    ownership: "team",
    title: "LMFoundry",
    category: "AI · Enterprise Platform",
    platform: "Web",
    image: { src: "/images/work/lmfoundry.webp", width: 1600, height: 891 },
    liveUrl: "https://www.lmfoundry.com/",
    summary:
      "An enterprise AI platform for building, fine-tuning and running language models and AI agents in the cloud, on-premise or at the edge.",
    industry: "AI · Enterprise software",
    challenge: "Companies need AI that runs where their data lives, with security and governance built in.",
    solution: "LMFoundry is an enterprise AI platform for building, fine-tuning and running language models and AI agents in the cloud, on-premise or at the edge.\n\nIt brings an AI Workbench to build, train and refine models, a gallery of pre-built and custom models, fine-tuning, evaluation and observability for models in production, AI agents that work together on business tasks, and enterprise knowledge sources with governance built in. In English and French. “Your data never leaves your domain.”",
    features: [
      "AI Workbench to build, train and refine models",
      "A gallery of pre-built and custom models",
      "Fine-tuning, evaluation and observability in production",
      "AI agents that work together on business tasks",
      "Enterprise knowledge sources with governance built in",
    ],
    scope: ["AI", "Enterprise"],
    technologies: ["LLMs", "AI Agents", "On-premise"],
    contribution: "ETQAN's founder worked on the platform as an engineer.",
  },
  {
    id: "ds-mate-tutorial",
    ownership: "team",
    title: "DS-Mate Tutorial",
    category: "Web · Onboarding",
    platform: "Web",
    image: { src: "/images/work/ds-mate-tutorial.webp", width: 1600, height: 894 },
    liveUrl: "https://tutorial.ds-mate.com/",
    summary:
      "The guided onboarding for DS-Mate: five short video lessons that take a new seller from connecting a store to fulfilling the first order.",
    industry: "E-commerce · Onboarding",
    challenge: "New DS-Mate sellers need to get from an empty account to their first order on day one.",
    solution: "Five short video lessons, about fifteen minutes in all, in three modules: setup, daily work and optimise. They cover connecting a store, importing a product, linking existing products, fulfilling orders and handling billing.\n\nA progress tracker lets sellers pick up where they left off or start from any lesson. It is free, with no extra sign-up, and lives alongside the DS-Mate app.",
    features: [
      "Five lessons of about three minutes each, in three modules",
      "Connect a store, import and link products, fulfil orders, handle billing",
      "A progress tracker; start from any lesson",
      "Free, with no extra sign-up",
    ],
    scope: ["Web Development", "Onboarding"],
    technologies: ["Next.js", "TypeScript"],
    contribution: "ETQAN's founder worked on the tutorial site's frontend in Next.js and TypeScript.",
  },
  {
    id: "etqan-studio",
    ownership: "etqan",
    title: "ETQAN",
    category: "Website · CMS · Branding",
    platform: "Web",
    image: { src: "/images/work/etqan-studio.webp", width: 1600, height: 871 },
    liveUrl: "https://www.etqanpp.com/",
    summary:
      "ETQAN's own bilingual website and the content dashboard behind it — the site you are on.",
    industry: "Software development · Business systems",
    country: "Egypt",
    challenge: "Companies need one team for the website, the app and the system behind them.",
    solution: "The ETQAN website is the bilingual site of ETQAN (ETQAN++), a software company founded in Giza, Egypt, that builds custom business systems such as ERP and CRM, integrations, and web and mobile apps. ETQAN designed and built it in-house.\n\nThe team edits every service, project and article from a custom admin dashboard, and changes reach the live site within seconds. Every ETQAN project follows six steps, from discovery to launch, then ongoing support.",
    features: [
      "Arabic and English, right to left and left to right",
      "Services, portfolio, blog and contact, edited from a custom dashboard",
      "On-demand updates: dashboard edits reach the site within seconds",
      "SEO, structured data and accessibility built in",
    ],
    scope: ["Web Development", "CMS", "Branding"],
    technologies: ["Next.js", "Django REST", "PostgreSQL", "Tailwind CSS"],
    contribution: "Designed and built by ETQAN: the Next.js site on a Django back end, and the admin CMS the team uses to edit it.",
  },
];

/** Which services each project demonstrates (from each project's delivered scope). */
export const PROJECT_SERVICES: Record<string, string[]> = {
  "original-software": ["web-development", "ui-ux-design-branding"],
  tazakka: ["mobile-app-development"],
  hawadeet: ["mobile-app-development"],
  "ds-mate": ["custom-software-development", "web-development"],
  "etqan-tutor": ["custom-software-development", "web-development"],
  "qalamy-academy": ["web-development"],
  "teslla-study": ["web-development"],
  agentopia: ["custom-software-development"],
  lmfoundry: ["custom-software-development"],
  "ds-mate-tutorial": ["web-development"],
  "etqan-studio": ["web-development", "ui-ux-design-branding"],
};

/**
 * Service slugs before the SEO rename (ETQAN-039). The backend creates 301s when a slug changes;
 * this map keeps fallback content, images and redirects working if the API still has old slugs.
 */
export const LEGACY_SERVICE_SLUGS: Record<string, string> = {
  "mobile-apps": "mobile-app-development",
  "custom-software": "custom-software-development",
  "ui-ux-branding": "ui-ux-design-branding",
};
export const canonicalServiceSlug = (slug: string) => LEGACY_SERVICE_SLUGS[slug] ?? slug;

export const PROCESS: TimelineItem[] = [
  { date: "01", title: "Assess", subtitle: "Understand how you work. Pick the first module.", description: "We map how your company runs today: sales, stock, purchasing, accounts and customer follow-up, and the spreadsheets and tools behind them. Then we agree which module to build first and what it must do." },
  { date: "02", title: "Build", subtitle: "Design, build, test with real data.", description: "We design screens you can try before any code is written, build the first module in short phases, test it with your real data, move your data over and train your team." },
  { date: "03", title: "Scale", subtitle: "Add modules. Connect. Improve.", description: "We add modules, integrations with your store and WhatsApp, and automation as the business needs them, and keep supporting and improving the system after launch." },
];

/* ------------------------------------------------------------------ */
/* Arabic fallbacks — used until the dashboard's Arabic fields are filled */
/* ------------------------------------------------------------------ */

export const SITE_AR: SiteContent = {
  badge: "إتقان (ETQAN++) · شركة برمجيات في مصر",
  subtitle:
    "تبني إتقان أنظمة ERP وCRM مخصصة للشركات في مصر: المبيعات والمخازن والمشتريات والحسابات ومتابعة العملاء في نظام واحد، مربوط بمتجرك الإلكتروني والواتساب. نبدأ بموديول واحد ثم نتوسع على مراحل.",
  about:
    "إتقان تعني الإحكام في العمل، وهكذا نبني. نحن شركة برمجيات في مدينة السادس من أكتوبر بالجيزة، نبني أنظمة ERP وCRM مخصصة، ونربطها بالمتجر والمخزون والواتساب، ونطوّر تطبيقات الويب والموبايل المرتبطة بها، من أول جلسة لفهم عملك حتى الدعم المستمر.",
  contact: { ...SITE.contact, address: "السادس من أكتوبر، الجيزة، مصر" },
};

/** Keyed by service slug so API services can pick up an Arabic fallback. */
export const SERVICES_AR: Record<string, Pick<Service, "title" | "description" | "tags" | "longDescription">> = {
  "custom-software-development": {
    title: "برمجة أنظمة ERP وCRM مخصصة للشركات في مصر",
    description: "نبني أنظمة ERP وCRM مخصصة لشركتك في مصر: المبيعات والمخازن والمشتريات والحسابات ومتابعة العملاء في نظام واحد مربوط بالمتجر والواتساب. نبدأ بموديول واحد.",
    tags: ["نظام ERP مخصص لإدارة الشركة", "برنامج CRM لمتابعة العملاء", "برنامج مخازن ومبيعات ومشتريات", "ربط المتجر والمخزون والواتساب", "ربط الأنظمة وأتمتة المهام", "تقارير وصلاحيات وسجل للعمليات"],
    longDescription: "إتقان شركة برمجيات في مدينة السادس من أكتوبر بالجيزة، تبني أنظمة ERP وCRM مخصصة للشركات في مصر: نظام ERP لإدارة المبيعات والمخازن والمشتريات والحسابات، وبرنامج CRM لمتابعة العملاء وعروض الأسعار، وربط المتجر الإلكتروني بالمخزون والواتساب. يُبنى النظام على طريقة عمل شركتك الفعلية، ونبدأ معك بالجزء الأهم ثم نتوسع على مراحل.\n\nتحتاج نظاماً مخصصاً (سيستم خاص بشركتك) عندما تصبح جداول Excel والأدوات المتفرقة عبئاً: بيانات مكررة في أكثر من مكان، ومخزون لا يطابق المبيعات، وعملاء تضيع متابعتهم بين المحادثات، وتقارير تحتاج أياماً لتجهيزها. وإذا كان برنامج جاهز يغطي معظم احتياجك، فسننصحك به بصراحة؛ فالنظام المخصص مناسب حين تكون طريقة عملك هي ما يميزك ولا تناسبها القوالب الجاهزة.\n\nأنظمة ERP لإدارة الأعمال: نظام واحد يجمع المبيعات وعروض الأسعار، والمخزون والمخازن المتعددة، والمشتريات والموردين، والحسابات والمصروفات والخزينة، مع صلاحيات لكل موظف ولوحة متابعة تعرض أرقام اليوم لصاحب العمل. يمكنك البدء بموديول واحد، مثل برنامج المخازن والمبيعات (سيستم مخازن)، ثم إضافة باقي الأقسام حين تحتاجها.\n\nبرنامج CRM لمتابعة العملاء والمبيعات: ملف واحد لكل عميل، ومراحل بيع واضحة، وعروض أسعار ومهام وتذكيرات بالمتابعة، وتقارير توضح حالة كل فرصة بيع. ويمكن ربط النظام بالواتساب عبر WhatsApp Business Platform من خلال أحد مزوّديها، لتبقى محادثات العملاء مرتبطة بملفاتهم بدل أن تضيع في هواتف الموظفين.\n\nربط المتجر والمخزون والواتساب: تجميع الطلبات من الموقع والواتساب والفرع في نظام واحد، ومزامنة المخزون مع كل عملية بيع، وإرسال رسائل تأكيد الطلب وحالته للعميل على الواتساب. ونربط النظام بمنصات مثل Shopify وWooCommerce وسلة وزد عبر واجهاتها البرمجية الرسمية، وبشركات الشحن حين تتيح ذلك.\n\nالربط والأتمتة: نربط النظام بالأدوات التي تستخدمها اليوم، مثل بوابات الدفع والبريد ونماذج الموقع، ونؤتمت المهام المتكررة كإدخال البيانات والتقارير الدورية والإشعارات. وحين يفيد ذلك فعلاً، نضيف قدرات الذكاء الاصطناعي داخل النظام، مثل تلخيص محادثة العميل أو تصنيف الرسائل الواردة، على أن يراجع الموظف النتيجة ويتخذ القرار.\n\nطريقة العمل: نبدأ بجلسة لفهم عملياتك وتوثيقها، ثم نحدد نطاق المرحلة الأولى، ونصمم واجهات يمكنك تجربتها قبل البرمجة، ونبني على مراحل قصيرة تختبرها ببيانات حقيقية. بعد ذلك ننقل بياناتك من الجداول الحالية، وندرّب فريقك، ونواصل الدعم والتطوير بعد التشغيل.\n\nالتقنيات: واجهات ويب سريعة بـ Next.js وReact تعمل على الكمبيوتر والموبايل، وخادم مبني بـ Django أو Node.js، وقاعدة بيانات PostgreSQL، واستضافة سحابية مع نسخ احتياطي وسجل للعمليات يوضح من فعل ماذا ومتى. ويدعم النظام العربية والإنجليزية بواجهة مصممة من اليمين إلى اليسار.\n\nما الذي يحدد المدة والتكلفة: عدد الموديولات، وعدد التكاملات مع الأنظمة الأخرى، وحجم البيانات المطلوب نقلها، وعدد الفروع والمستخدمين. لذلك نحدد النطاق معك أولاً، ونقترح مرحلة أولى واضحة، ثم نخطط للمراحل التالية حسب ما يحتاجه عملك.",
  },
  "web-development": {
    title: "تطوير مواقع ومنصات ويب للشركات في مصر والخليج",
    description: "مواقع شركات ومتاجر إلكترونية ومنصات ويب ولوحات تحكم، سريعة وعربية أولاً، مبنية على Next.js وجاهزة لمحركات البحث ويسهل على فريقك إدارتها.",
    tags: ["مواقع الشركات", "المتاجر الإلكترونية", "منصات وبوابات عملاء", "Next.js و React", "نظام إدارة محتوى", "جاهزية لمحركات البحث"],
    longDescription: "نطوّر في إتقان مواقع الشركات والمتاجر الإلكترونية ومنصات الويب ولوحات التحكم للشركات في مصر والخليج، بتقنيات حديثة مثل Next.js وReact. كل موقع نبنيه سريع وآمن، ويدعم العربية والإنجليزية بتصميم صحيح من اليمين إلى اليسار، ومعه نظام لإدارة المحتوى يستخدمه فريقك دون الحاجة إلى مطوّر.\n\nماذا نبني: موقع تعريفي للشركة يشرح خدماتها ويستقبل طلبات العملاء، ومتجر إلكتروني بكتالوج وسلة ودفع إلكتروني، ومنصة ويب أو بوابة عملاء بحسابات وصلاحيات، ولوحات تحكم داخلية لإدارة البيانات والطلبات.\n\nعربي أولاً: نصمم النسخة العربية كأساس لا كترجمة، بخطوط عربية واضحة وتخطيط من اليمين إلى اليسار ونصوص تُقرأ بشكل طبيعي، مع نسخة إنجليزية مرتبطة بها لمحركات البحث.\n\nالأداء ومحركات البحث: روابط واضحة، وبيانات منظمة، وعنوان ووصف لكل صفحة، وسرعة تحميل جيدة على شبكات الموبايل، وخريطة موقع تتحدث تلقائياً. ونجهز التحليلات وتتبع التحويلات لتعرف أي الصفحات تجلب لك العملاء.\n\nإدارة المحتوى: لوحة تحكم بسيطة يضيف منها فريقك الصفحات والمقالات والمنتجات والصور، ويعدّل العناوين والوصف الخاص بمحركات البحث، بالعربية والإنجليزية.\n\nإذا كان ما تحتاجه نظاماً لإدارة الطلبات أو المخزون أو العملاء أكثر من موقع، فخدمة برمجة الأنظمة المخصصة هي الأنسب لك، ويمكن ربطها بموقعك لاحقاً.\n\nما الذي يحدد المدة والتكلفة: عدد الصفحات وأنواعها، واللغات، والمزايا مثل الدفع والحسابات، والتكاملات مع الأنظمة الأخرى، ونقل المحتوى الحالي. نحدد النطاق معك أولاً، ثم نبني على مراحل واضحة، ونواصل الدعم والتحديثات بعد الإطلاق.",
  },
  "mobile-app-development": {
    title: "برمجة تطبيقات موبايل iOS وAndroid في مصر والخليج",
    description: "تطبيقات iOS وAndroid من قاعدة برمجية واحدة بـ Flutter أو React Native، عربية أولاً ومربوطة بنظامك ولوحة التحكم، من الفكرة إلى النشر في المتاجر.",
    tags: ["iOS و Android", "Flutter", "React Native", "الخادم ولوحة التحكم", "الإشعارات والروابط العميقة", "النشر على المتاجر"],
    longDescription: "نطوّر تطبيقات موبايل لنظامي iOS وAndroid من قاعدة برمجية واحدة باستخدام Flutter أو React Native، لتطلق تطبيقك على المتجرين وتدير منتجاً واحداً بدل اثنين. نتولى الرحلة كاملة: تصميم تجربة المستخدم، وبرمجة التطبيق، والخادم ولوحة التحكم التي تديره، والنشر على App Store وGoogle Play.\n\nمتى تحتاج تطبيقاً: حين يستخدم عملاؤك خدمتك بشكل متكرر، أو تحتاج إلى إشعارات فورية، أو إلى مزايا تعمل دون اتصال بالإنترنت. وإذا كان الاستخدام عرضياً، فقد يكفيك موقع ويب سريع أو تطبيق ويب (PWA)، وسنخبرك بذلك بوضوح قبل البدء.\n\nماذا يشمل التطبيق: تسجيل الدخول والحسابات، والإشعارات، والتخزين المحلي، والروابط العميقة، ورفع الصور والملفات، والدفع داخل التطبيق حين يلزم، مع ربطه بنظامك أو بلوحة التحكم عبر واجهات API.\n\nعربي أولاً: واجهات مصممة للقراءة من اليمين إلى اليسار، وخطوط عربية واضحة، ودعم للإنجليزية من البداية، حتى لا تحتاج إلى إعادة تصميم حين تتوسع إلى سوق جديد.\n\nFlutter أم React Native: كلاهما يبني تطبيقاً واحداً للنظامين. نختار بينهما حسب طبيعة التطبيق والمزايا المطلوبة وخطة تطويره بعد الإطلاق، ونشرح لك سبب الاختيار.\n\nالنشر وما بعده: نجهز حسابات المتاجر وصفحة التطبيق ومتطلبات المراجعة، ثم نتابع الأداء والأعطال ونطلق التحديثات.\n\nما الذي يحدد المدة والتكلفة: عدد الشاشات والمزايا، والخادم ولوحة التحكم، والتكاملات مع الأنظمة الأخرى. نحدد النطاق معك أولاً، ونبدأ بنسخة أولى مركزة ثم نضيف المزايا على مراحل.",
  },
  "ui-ux-design-branding": {
    title: "تصميم واجهات UI/UX عربية وهوية بصرية",
    description: "نصمم واجهات مواقع وتطبيقات وأنظمة إدارة عربية أولاً، وهويات بصرية متكاملة، من الشعار واللغة البصرية إلى أنظمة تصميم يسهل تنفيذها وتطويرها.",
    tags: ["الهوية البصرية", "تصميم UI/UX", "واجهات عربية من اليمين لليسار", "تصميم لوحات التحكم", "نماذج تفاعلية قبل البرمجة", "أنظمة التصميم"],
    longDescription: "نصمم في إتقان واجهات المواقع والتطبيقات وأنظمة الإدارة، والهويات البصرية للشركات، بالعربية أولاً. الهدف منتج سهل الاستخدام وعلامة تجارية سهلة التذكّر، مبنيان على سلوك عملائك الفعلي لا على الذوق وحده.\n\nتصميم تجربة المستخدم والواجهات: نبدأ بفهم المستخدمين ورحلتهم، ثم نرسم مخطط الشاشات، ونصمم نموذجاً تفاعلياً يمكن تجربته قبل البرمجة، ونسلّم التصميم النهائي جاهزاً للتنفيذ.\n\nواجهات عربية صحيحة: تخطيط من اليمين إلى اليسار، وخطوط عربية مقروءة، وأرقام ونصوص تُعرض بشكل سليم، لا نسخة معكوسة من التصميم الإنجليزي.\n\nلوحات التحكم وأنظمة الإدارة: نصمم شاشات الأنظمة الداخلية مثل ERP وCRM بحيث يجد الموظف ما يحتاجه بسرعة: جداول واضحة، وفلاتر، ونماذج إدخال مختصرة، وصلاحيات مفهومة.\n\nالهوية البصرية: الشعار والألوان والخطوط واللغة البصرية ودليل استخدامها، لتظهر علامتك بشكل متسق في الموقع والتطبيق ووسائل التواصل.\n\nأنظمة التصميم: نسلّم مكونات قابلة لإعادة الاستخدام وقواعد واضحة للألوان والمسافات والخطوط، ليبقى منتجك متسقاً مع نموه ويسهل على المطورين تنفيذه.",
  },
};

/** Keyed by project id/slug. Product names stay in their original form. */
export const PROJECTS_AR: Record<string, Pick<Project, "category" | "platform" | "summary" | "features" | "scope" | "contribution" | "challenge" | "solution" | "industry" | "country"> & { results?: Result[] }> = {
  "original-software": {
    industry: "تجارة إلكترونية · تراخيص برمجيات",
    country: "العراق",
    challenge: "يحتاج الأفراد والشركات والبنوك والجهات الحكومية في العراق إلى تراخيص برمجيات أصلية يدفعون ثمنها محلياً ويستلمونها فوراً.",
    solution: "متجر إلكتروني لتراخيص البرمجيات الأصلية في العراق والمنطقة: بالعربية أولاً مع الإنجليزية والكردية، وأسعار بالدينار العراقي، ودفع آمن وتسليم رقمي، وكل ذلك يُدار من لوحة تحكم متكاملة.\n\nالتراخيص من أكثر من عشرين شركة برمجيات. يدفع العميل محلياً عبر زين كاش أو FIB أو فيزا أو ماستركارد، ويفعّل البرنامج بكود الترخيص الأصلي ويحمّله من الموقع الرسمي.",
    category: "تصميم UI/UX · تطوير ويب · تجارة إلكترونية",
    platform: "ويب",
    summary: "متجر إلكتروني عربي لتراخيص البرمجيات الأصلية، يخدم الشركات والبنوك والجهات الحكومية.",
    features: [
      "واجهة متجر عربية بالكامل (RTL) بهوية فاخرة بالأسود والذهبي",
      "كتالوج منتجات وعروض وقائمة أمنيات وسلة مشتريات",
      "ثلاث خطوات بسيطة لشراء البرامج الأصلية وتنزيلها وتفعيلها",
    ],
    scope: ["تصميم UI/UX", "تطوير ويب", "تجارة إلكترونية"],
    contribution: "صمّمته إتقان وطوّرته بالكامل: تجربة وواجهة مستخدم مبنية على الهوية، وواجهة المتجر العربية، والكتالوج والعروض وقائمة الأمنيات والسلة ورحلة الشراء والتنزيل والتفعيل.",
  },
  tazakka: {
    industry: "دين وأسلوب حياة",
    challenge: "الاستيقاظ لصلاة الفجر والمحافظة على كل صلاة في وقتها أمر صعب الاستمرار عليه يوماً بعد يوم.",
    solution: "تزكّى تطبيق إسلامي مبني بـ React Native: مواقيت الصلاة حسب توقيتك المحلي مع عدّاد تنازلي للصلاة القادمة، ومنبّه للفجر وتذكيرات بالصلوات، ونقاط وسلسلة التزام لكل صلاة من 7 أيام حتى سنة كاملة.\n\nجدول تاريخي لكل صلاة يوضح الالتزام مع الوقت، ومعه محتوى تحفيزي وعدّاد خطوات. التطبيق متاح على Google Play باسم “Tazakka: Fajr Alarm & Prayers” بالعربية والإنجليزية.",
    category: "تطبيق جوال · React Native",
    platform: "iOS و Android",
    summary: "تطبيق إسلامي يساعد المستخدمين على الاستيقاظ لصلاة الفجر والمواظبة على العبادة اليومية عبر التذكيرات والمحتوى التحفيزي والتحديات وعدّاد الخطوات.",
    features: [
      "تذكيرات مخصصة للصلاة والاستيقاظ للفجر عبر الإشعارات",
      "محتوى تحفيزي وتحديات تفاعلية للعبادة",
      "عدّاد الخطوات",
      "واجهة متعددة اللغات",
      "روابط عميقة إلى محتوى التطبيق",
      "تخزين محلي سريع وحركات انسيابية",
    ],
    scope: ["تطبيق جوال", "الأداء", "الحركات"],
    results: [
      { value: "+100K", label: "تنزيل", source: "صفحة التطبيق على Google Play" },
      { value: "+60,000", label: "مستخدم نشط", source: "Google Play Console" },
    ],
    contribution: "بناه مؤسس إتقان بصفته مهندس React Native قبل تأسيس إتقان: بنية التطبيق وتحسين الأداء والحركات الانسيابية ودعم تعدد اللغات والإشعارات والتخزين المحلي بـ MMKV والروابط العميقة وجلب البيانات بـ SWR.",
  },
  hawadeet: {
    industry: "تواصل اجتماعي · حكايات",
    challenge: "كتابة الحكايات عادةً عمل فردي، وحواديت تجعلها عملاً مشتركاً للمتحدثين بالعربية.",
    solution: "تطبيق اجتماعي يكتب فيه المتحدثون بالعربية الحكايات معاً، كل واحد جزءاً: ابدأ حكاية واترك غيرك يكمل الجزء التالي، مع الإعجابات والتعليقات والمحادثات.\n\nمبني بـ React Native وExpo مع React Query والروابط العميقة وتحميل أخف للوسائط، ومنشور بواسطة TechYAM على App Store (آيفون وآيباد وأجهزة ماك بمعالجات Apple، بنظام iOS 15.1 أو أحدث) وعلى Google Play.",
    category: "تطبيق جوال · React Native · Expo",
    platform: "iOS و Android",
    summary: "منصة اجتماعية للمستخدمين العرب للنشر والإعجاب والتعليق ومشاركة المحتوى، بتجربة مُكيّفة مع الثقافة المحلية وتعامل سلس مع الوسائط.",
    features: [
      "خلاصة بالمنشورات والإعجابات والتعليقات والمشاركات",
      "رفع الوسائط والتعامل السلس معها",
      "روابط عميقة إلى المنشورات والملفات الشخصية",
      "iOS وAndroid من قاعدة برمجية واحدة",
    ],
    scope: ["تطبيق جوال", "الوسائط", "الأداء"],
    contribution: "بناه مؤسس إتقان بصفته مهندس React Native قبل تأسيس إتقان: تطوير متعدد المنصات باستخدام Expo، وجلب البيانات بـ React Query، والروابط العميقة، والتعامل مع الوسائط، وتحسين الأداء على iOS وAndroid.",
  },
  "ds-mate": {
    industry: "تجارة إلكترونية · دروب شيبينج",
    country: "المملكة المتحدة",
    challenge: "البيع على أكثر من منصة في نفس الوقت يعني بيع منتجات نفدت، ونسخ الطلبات يدوياً، وتذاكر “فين طلبي؟”.",
    solution: "DS-Mate، المبنية لشركة Almdrasa البريطانية، تربط المتاجر على Shopify وAmazon وeBay وTikTok Shop وWalmart وShein وTemu وWooCommerce وAliExpress بالموردين مثل AliExpress وAlibaba، وتنفّذ الطلبات تلقائياً.\n\nالتنفيذ التلقائي ينتظر ست ساعات افتراضياً قبل الدفع للمورد، فلا تكلّف الإلغاءات المبكرة شيئاً. يُعدَّل المنتج مرة واحدة ويُنشر في كل المتاجر، وتقارير الأرباح تخصم تكلفة المورد ورسوم المنصات تلقائياً، وللمساعدين حسابات دخول خاصة مع تسجيل كل إجراء في سجل تدقيق.",
    category: "منصة ويب · أتمتة · تكاملات",
    platform: "ويب",
    summary: "منصة لأتمتة الدروب شيبينج تربط متاجر التجارة الإلكترونية بالموردين وتؤتمت الطلبات على نطاق واسع.",
    features: [
      "ربط المتاجر والموردين في لوحة تحكم واحدة",
      "مسارات أتمتة للطلبات والتتبّع",
      "لوحات إدارة ولوحات تشغيل",
      "تدفقات بيانات معقدة عبر واجهات API خارجية",
    ],
    scope: ["تطوير متكامل", "لوحات التحكم", "الأتمتة"],
    contribution: "بناه مؤسس إتقان بصفته مهندساً متكاملاً (Full-stack) قبل تأسيس إتقان: بنية الواجهة الأمامية، ولوحات التحكم والإدارة، ومسارات الأتمتة، وتكاملات API، وتدفقات البيانات المعقدة، مع التركيز على الأداء وسهولة الاستخدام.",
  },
  "etqan-tutor": {
    industry: "تعليم · أكاديميات القرآن",
    challenge: "المدرسة القرآنية الأونلاين تدير طلاباً ومعلمين وحصصاً مباشرة ومدفوعات وأولياء أمور يريدون متابعة التقدم.",
    solution: "إتقان تيوتر يدير كل ذلك في منصة واحدة: اشتراكات تولّد الحصص، وحضور الطلاب والمعلمين، وفواتير العائلات ورواتب المعلمين، ومنهج يربط المستويات بالسور ونطاقات الآيات عند تفعيله.\n\nتعمل على الويب ويمكن تثبيتها على الجوال والكمبيوتر من غير متجر تطبيقات، بالعربية والإنجليزية، بأربع بوابات: الإدارة والمعلم وولي الأمر والطالب. السور الـ114 كلها مدمجة، ولكل أكاديمية مساحة بيانات مستقلة.",
    category: "منصة ويب · تعليم · SaaS",
    platform: "ويب",
    summary: "منصة لأكاديميات القرآن تدير مدرسة أونلاين كاملة: الطلاب والمعلمين والحصص المباشرة والمدفوعات وأولياء الأمور، ويمكن ربط مستويات المنهج بالسور ونطاقات الآيات.",
    features: [
      "اشتراكات تولّد الحصص المتكررة، ويمكن تفعيل التعويض والحصص التجريبية",
      "حضور الطلاب والمعلمين مع تنبيه أولياء الأمور عند الغياب",
      "فواتير عائلية، ودفع أونلاين عبر Stripe أو PayPal عند التفعيل",
      "رواتب المعلمين محسوبة من الحصص التي درّسوها",
      "منهج اختياري: مستويات مرتبطة بالسور ونطاقات الآيات، وواجبات وشهادات",
      "أربع بوابات: الإدارة والمعلم وولي الأمر والطالب، بالعربية والإنجليزية",
    ],
    scope: ["منصة ويب", "SaaS", "تعليم"],
    contribution: "منتج من إتقان، أسّسه وبناه مؤسس إتقان باستخدام Next.js وDjango: يمكن ربط موضوعات المنهج بسورة ونطاق آيات عبر السور الـ114 كلها، ولكل أكاديمية مساحة بيانات مستقلة.",
  },
  "qalamy-academy": {
    industry: "تعليم · القرآن واللغة العربية",
    challenge: "تريد العائلات أن يتعلم أبناؤها، وأن يتعلموا هم أيضاً، القرآن والعربية مع معلم مخصص وفي أوقات تناسب أسبوعهم.",
    solution: "قلمي أكاديمية أونلاين للقرآن واللغة العربية تعمل على إتقان تيوتر: حصص مباشرة فردية في التجويد وحفظ القرآن والعربية للأطفال من عمر خمس سنوات وللكبار.\n\nيختار الطالب معلماً أو معلمة والوقت المناسب له. تحصل العائلات على خصم 20% عند اشتراك فردين أو أكثر، وهناك برنامج رمضاني مكثف بحصص يومية بعد التراويح، ويمكن لكل طالب البدء بحصة تجريبية مجانية مع رد خلال يوم عمل واحد.",
    category: "منصة ويب · تعليم",
    platform: "ويب",
    summary: "أكاديمية أونلاين للقرآن واللغة العربية بحصص مباشرة فردية في التجويد والحفظ والعربية للأطفال والكبار، تعمل على منصة إتقان تيوتر.",
    features: [
      "حصص فيديو مباشرة فردية في الوقت الذي يختاره الطالب",
      "التجويد وحفظ القرآن واللغة العربية",
      "اختيار معلم أو معلمة",
      "خصم عائلي عند اشتراك فردين أو أكثر",
      "حصة تجريبية مجانية",
    ],
    scope: ["منصة ويب", "تعليم"],
    contribution: "تعمل على إتقان تيوتر، منصة الأكاديميات التي بنتها إتقان، بالعربية والإنجليزية.",
  },
  "teslla-study": {
    industry: "تعليم · الدراسة بالخارج",
    country: "تركيا",
    challenge: "الدراسة في تركيا من الخارج تعني اختيار الجامعات، والتقديم، والتأشيرة.",
    solution: "تسلا ستادي موقع ثنائي اللغة بالعربية والإنجليزية يرشد الطلاب العرب المتجهين للبكالوريوس أو الماجستير أو الدكتوراه في كل ذلك عبر خمس خطوات: الاختيار، الأوراق، التقديم، القبول، الوصول.\n\nيراجع الفريق الشهادات، ويتولى الترجمة والتصديقات، ويقدّم الطلبات على بوابات الجامعات، ويرشد الطلاب في التأشيرة والإقامة والسكن. خمس جامعات شريكة في إسطنبول، من Işık (1996) حتى Fenerbahçe (2016)، واستشارة مجانية بالعربية على واتساب.",
    category: "موقع إلكتروني · تعليم",
    platform: "ويب",
    summary: "موقع ثنائي اللغة بالعربية والإنجليزية يرشد الطلاب العرب في التقديم على الجامعات التركية، من اختيار الجامعة حتى التأشيرة.",
    features: [
      "خمس خطوات: الاختيار، الأوراق، التقديم، القبول، الوصول",
      "مراجعة الشهادات والترجمة والتصديقات",
      "إرشاد في التأشيرة والإقامة والسكن",
      "جامعات شريكة في إسطنبول",
      "نموذج استشارة مجانية بالعربية",
    ],
    scope: ["تطوير ويب", "ثنائي اللغة"],
    contribution: "بناه مؤسس إتقان: الموقع ثنائي اللغة من اليمين لليسار ومن اليسار لليمين، مع نموذج الاستشارة.",
  },
  agentopia: {
    industry: "ذكاء اصطناعي · أدوات المطورين",
    challenge: "تشغيل وكلاء الذكاء الاصطناعي سهل، لكن متابعتهم صعبة.",
    solution: "أجنتوبيا تحوّلهم إلى شركة: وظّف موظفين بالذكاء الاصطناعي من ستة قوالب أدوار، وامنحهم مكتباً، وسلّم المدير مهمة، وراجع الشغل قبل اعتماده. لكل موظف تعليمات قابلة للتعديل من أحد عشر حقلاً، بإصدارات وإمكانية الرجوع، وأوامر الطرفية والوصول للشبكة وتعديل الملفات تنتظر موافقتك.\n\nمكتب حي يوضح من يعمل ومن ينتظر ومن متوقف. التطبيق ويب مع مشغّل محلي على جهازك، يعمل بحسابك في Claude Code أو OpenAI Codex. لا يتم تخزين بياناتك، ولا يعمل أي نموذج قبل أن تربطه بنفسك.",
    category: "ذكاء اصطناعي · تطبيق ويب",
    platform: "ويب",
    summary: "يحوّل وكلاء الذكاء الاصطناعي إلى شركة: وظّف موظفين بالذكاء الاصطناعي، وامنحهم مكتباً، وسلّم المدير مهمة، وراجع الشغل قبل اعتماده.",
    features: [
      "ستة قوالب أدوار: مدير، فرونت إند، باك إند، UI/UX، اختبار، وبحث",
      "تعليمات قابلة للتعديل لكل موظف، بإصدارات وإمكانية الرجوع",
      "المدير يخطط للعمل ويوزّع المهام الفرعية على المتخصصين",
      "أوامر الطرفية والوصول للشبكة وتعديل الملفات تنتظر موافقتك",
      "مكتب حي يوضح من يعمل ومن ينتظر ومن متوقف",
    ],
    scope: ["ذكاء اصطناعي", "تطبيق ويب"],
    contribution: "بناه مؤسس إتقان: تطبيق Next.js مع مشغّل محلي يعمل بحساب Claude Code أو Codex الخاص بالمستخدم دون تخزين بياناته.",
  },
  lmfoundry: {
    industry: "ذكاء اصطناعي · برمجيات مؤسسية",
    challenge: "تحتاج الشركات إلى ذكاء اصطناعي يعمل حيث توجد بياناتها، مع أمان وحوكمة مدمجين.",
    solution: "LMFoundry منصة ذكاء اصطناعي للمؤسسات لبناء النماذج اللغوية ووكلاء الذكاء الاصطناعي وضبطها وتشغيلها على السحابة أو داخل الشركة أو على الأطراف.\n\nتضم AI Workbench لبناء النماذج وتدريبها وتحسينها، ومعرضاً لنماذج جاهزة ومخصصة، وضبطاً دقيقاً وتقييماً ومراقبة للنماذج في التشغيل، ووكلاء ذكاء اصطناعي يتعاونون في مهام العمل، ومصادر معرفة مؤسسية مع حوكمة مدمجة. بالإنجليزية والفرنسية. “بياناتك لا تغادر نطاقك أبداً.”",
    category: "ذكاء اصطناعي · منصة مؤسسية",
    platform: "ويب",
    summary: "منصة ذكاء اصطناعي للمؤسسات لبناء النماذج اللغوية ووكلاء الذكاء الاصطناعي وتدريبها وتشغيلها على السحابة أو داخل الشركة أو على الأطراف.",
    features: [
      "AI Workbench لبناء النماذج وتدريبها وتحسينها",
      "معرض لنماذج جاهزة ومخصصة",
      "ضبط دقيق وتقييم ومراقبة للنماذج في التشغيل",
      "وكلاء ذكاء اصطناعي يتعاونون في مهام العمل",
      "مصادر معرفة مؤسسية مع حوكمة مدمجة",
    ],
    scope: ["ذكاء اصطناعي", "أنظمة مؤسسية"],
    contribution: "عمل مؤسس إتقان على المنصة بصفته مهندساً.",
  },
  "ds-mate-tutorial": {
    industry: "تجارة إلكترونية · تهيئة المستخدمين",
    challenge: "يحتاج بائعو DS-Mate الجدد إلى الانتقال من حساب فارغ إلى أول طلب في يومهم الأول.",
    solution: "خمسة دروس فيديو قصيرة، نحو خمس عشرة دقيقة في المجمل، في ثلاث وحدات: الإعداد، والعمل اليومي، والتحسين. تشرح ربط المتجر، واستيراد منتج، وربط المنتجات الموجودة، وتنفيذ الطلبات، والفوترة.\n\nمتتبّع للتقدم يتيح للبائع أن يكمل من حيث توقف أو يبدأ من أي درس. مجاني ومن غير تسجيل إضافي، وموجود بجانب تطبيق DS-Mate.",
    category: "ويب · تهيئة المستخدمين",
    platform: "ويب",
    summary: "دليل البداية لمنصة DS-Mate: خمسة دروس فيديو قصيرة تنقل البائع الجديد من ربط المتجر حتى تنفيذ أول طلب.",
    features: [
      "خمسة دروس مدة كل منها نحو ثلاث دقائق، في ثلاث وحدات",
      "ربط المتجر، واستيراد المنتجات وربطها، وتنفيذ الطلبات، والفوترة",
      "متتبّع للتقدم، مع إمكانية البدء من أي درس",
      "مجاني ومن غير تسجيل إضافي",
    ],
    scope: ["تطوير ويب", "تهيئة المستخدمين"],
    contribution: "عمل مؤسس إتقان على الواجهة الأمامية لموقع الدروس باستخدام Next.js وTypeScript.",
  },
  "etqan-studio": {
    industry: "تطوير برمجيات · أنظمة إدارة الأعمال",
    country: "مصر",
    challenge: "تحتاج الشركات إلى فريق واحد للموقع والتطبيق والنظام الذي يقف خلفهما.",
    solution: "موقع إتقان هو الموقع ثنائي اللغة لشركة إتقان (ETQAN++)، شركة برمجيات تأسست في الجيزة بمصر، وتبني أنظمة إدارة مخصصة مثل ERP وCRM، والتكاملات، وتطبيقات الويب والموبايل. صمّمته إتقان وبنته بنفسها.\n\nيعدّل الفريق كل خدمة ومشروع ومقال من لوحة إدارة مخصصة، وتظهر التعديلات على الموقع خلال ثوانٍ. وكل مشروع تنفذه إتقان يمر بست خطوات، من الاكتشاف حتى الإطلاق، ثم دعم مستمر.",
    category: "موقع إلكتروني · نظام إدارة محتوى · هوية",
    platform: "ويب",
    summary: "موقع إتقان ثنائي اللغة ولوحة إدارة المحتوى الخاصة به، وهو الموقع الذي تتصفحه الآن.",
    features: [
      "بالعربية والإنجليزية، من اليمين لليسار ومن اليسار لليمين",
      "الخدمات والأعمال والمدونة والتواصل، تُدار من لوحة تحكم مخصصة",
      "تحديث فوري: تعديلات لوحة التحكم تظهر على الموقع خلال ثوانٍ",
      "تهيئة لمحركات البحث وبيانات منظمة وإتاحة مدمجة",
    ],
    scope: ["تطوير ويب", "إدارة المحتوى", "الهوية"],
    contribution: "صمّمته إتقان وبنته: موقع Next.js على خلفية Django، ولوحة الإدارة التي يستخدمها الفريق لتعديله.",
  },
};

/** Arabic alt text for built-in screenshots, by project and position. */
export const GALLERY_ALT_AR: Record<string, string[]> = {
  "etqan-tutor": ["إتقان تيوتر: مستويات مرتبطة بالسور ونطاقات الآيات"],
  tazakka: [
    "تزكّى: مواقيت الصلاة بالدقيقة لتدرك الفجر كل يوم",
    "تزكّى: شجرة تنمو بقيامك للصلاة",
    "تزكّى: محتوى تزكوي: مقالات وصوتيات ومرئيات",
  ],
};

/** Arabic labels for the backend's project categories. */
export const PLATFORM_AR: Record<string, string> = {
  Web: "ويب",
  Mobile: "جوال",
  "UI/UX Design": "تصميم UI/UX",
  Enterprise: "أنظمة مؤسسية",
};

export const PROCESS_AR: TimelineItem[] = [
  { date: "01", title: "الفهم", subtitle: "نفهم طريقة عملك ونحدد أول موديول.", description: "نرسم طريقة عمل شركتك اليوم: المبيعات والمخازن والمشتريات والحسابات ومتابعة العملاء، والجداول والأدوات المستخدمة فيها. ثم نتفق على أول موديول نبنيه وما يجب أن يؤديه." },
  { date: "02", title: "البناء", subtitle: "نصمم ونبني ونختبر ببيانات حقيقية.", description: "نصمم واجهات يمكنك تجربتها قبل البرمجة، ونبني أول موديول على مراحل قصيرة، ونختبره ببياناتك الحقيقية، ثم ننقل بياناتك وندرّب فريقك." },
  { date: "03", title: "التوسّع", subtitle: "نضيف الموديولات ونربط ونحسّن.", description: "نضيف الموديولات والربط مع متجرك والواتساب والأتمتة حسب احتياج العمل، ونواصل دعم النظام وتطويره بعد التشغيل." },
];

export const processFor = (locale: Locale) => (locale === "ar" ? PROCESS_AR : PROCESS);

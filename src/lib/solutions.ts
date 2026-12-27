import type { Faq } from "./data";
import type { Locale } from "@/i18n/config";

/**
 * The dedicated sales pages under /services: one page per distinct thing a buyer searches for (ERP, CRM,
 * inventory & sales, store/WhatsApp integration). The dashboard's "custom-software-development" service stays
 * the overview that links to them. Copy lives in the code; bump STATIC_LASTMOD in sitemap.ts when it changes.
 *
 * Copy rules: no prices, no client claims we can't show, no superlatives, examples are labelled as examples,
 * and every page says plainly when a ready-made product is enough.
 */
export type SolutionSlug =
  | "erp-system-development"
  | "crm-development"
  | "inventory-sales-system"
  | "store-inventory-whatsapp-integration";

type Item = { title: string; text: string };

export type SolutionCopy = {
  /** Short name: menus, cards, breadcrumbs. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** The direct answer: what it is, for whom, from whom. Quotable on its own. */
  answer: string;
  card: string;
  signs: { heading: string; items: string[] };
  modules: { heading: string; intro: string; items: Item[] };
  example: { heading: string; text: string[] };
  compare: { heading: string; intro: string; columns: [string, string, string]; rows: [string, string, string][] };
  notFit: { heading: string; items: string[] };
  start: { heading: string; items: Item[] };
  faqs: Faq[];
  /** Prefilled WhatsApp message. */
  whatsappText: string;
  reading: { label: string; path: string }[];
};

export type Solution = { slug: SolutionSlug; copy: Record<Locale, SolutionCopy> };

/** The dashboard service these pages belong to (preselected in the contact form). */
export const SOLUTIONS_PARENT = "custom-software-development";

export const SOLUTIONS_UI = {
  ar: {
    hub: "أنظمة إدارة الأعمال التي نبنيها",
    hubIntro: "اختر المشكلة الأقرب لشركتك. كل نظام منها يعمل وحده، أو كأول جزء من نظام أكبر.",
    related: "أنظمة مرتبطة",
    overview: "نظرة عامة على أنظمة ERP وCRM",
    reading: "اقرأ قبل أن تقرر",
    ask: "اسألنا على واتساب",
    talk: "احكِ لنا عن شغلك",
    proofHeading: "نظام نبنيه ونشغّله بأنفسنا",
    proof: "Etqan Tutor نظام إدارة من بناء إتقان، يجمع الاشتراكات والمواعيد والحضور والفواتير ومستحقات المعلمين في مكان واحد، بصلاحيات مختلفة لكل دور. تعمل عليه أكاديمية Qalamy أونلاين. مجاله التعليم، لكنه يوضح كيف نبني نظاماً يُستخدم كل يوم.",
    proofCta: "شاهد Etqan Tutor",
  },
  en: {
    hub: "Business systems we build",
    hubIntro: "Pick the problem closest to yours. Each system works on its own, or as the first part of a bigger one.",
    related: "Related systems",
    overview: "Overview of our ERP and CRM systems",
    reading: "Read before you decide",
    ask: "Ask us on WhatsApp",
    talk: "Tell us how you work",
    proofHeading: "A system we build and run ourselves",
    proof: "Etqan Tutor is a management system built by ETQAN. It keeps subscriptions, schedules, attendance, invoices and teacher pay in one place, with different access for each role. Qalamy, an online academy, runs on it. Its field is education, but it shows how we build software that people use every day.",
    proofCta: "See Etqan Tutor",
  },
} as const;

const COST = { ar: "تكلفة نظام ERP وCRM: مخصص أم جاهز؟", en: "ERP and CRM cost: custom vs off-the-shelf", path: "/blog/erp-crm-system-cost-small-business" };
const CHOOSE = { ar: "كيف تختار شركة برمجة؟", en: "How to choose a software development company", path: "/blog/how-to-choose-a-software-development-company" };
const STOCK = { ar: "المخزون مش مظبوط في متجرك: الأسباب والحل", en: "Your store's inventory is not accurate: causes and fixes", path: "/blog/store-inventory-not-accurate-causes-and-fix" };
const ORDERS = { ar: "إزاي تجمع أوردرات الواتساب والموقع والشيتات في مكان واحد؟", en: "Bring WhatsApp, website and spreadsheet orders into one place", path: "/blog/organize-whatsapp-website-sheet-orders" };
const reading = (locale: Locale, ...posts: (typeof COST)[]) => posts.map((p) => ({ label: p[locale], path: p.path }));

const ERP: Solution = {
  slug: "erp-system-development",
  copy: {
    ar: {
      name: "نظام ERP مخصص",
      metaTitle: "برمجة نظام ERP مخصص للشركات في مصر | إتقان",
      metaDescription: "نبني نظام ERP مخصصاً لشركتك: مبيعات ومخازن ومشتريات وحسابات وخزينة في سيستم عربي واحد. نبدأ بموديول واحد، وننصحك بالجاهز لو كان يكفيك. احكِ لنا عن شغلك.",
      h1: "برمجة نظام ERP مخصص لشركتك",
      answer: "نظام ERP المخصص هو سيستم واحد يجمع المبيعات والمخازن والمشتريات والحسابات والخزينة، ومبني على خطوات شركتك أنت. إتقان شركة برمجيات في مدينة السادس من أكتوبر تبني هذه الأنظمة للشركات في مصر، وتعمل عن بُعد مع الشركات في الخليج. نبدأ بالقسم الذي يسبب أكبر مشكلة يومية، ثم نضيف الباقي على مراحل.",
      card: "المبيعات والمخازن والمشتريات والحسابات والخزينة في سيستم واحد، مبني على خطوات شركتك.",
      signs: {
        heading: "متى تحتاج شركتك نظام ERP؟",
        items: [
          "كل قسم له شيت Excel، والأرقام لا تتطابق عند آخر الشهر.",
          "الفاتورة تُكتب مرة في المبيعات، ومرة في المخزن، ومرة في الحسابات.",
          "صاحب الشركة يسأل أكثر من موظف حتى يعرف مبيعات اليوم ورصيد الخزينة.",
          "الخصومات والموافقات تتم بمكالمة أو رسالة، ولا يوجد سجل يوضح من وافق.",
          "البرنامج الحالي لا يغطي خطوة أساسية في شغلك، فتُكملها خارج البرنامج.",
        ],
      },
      modules: {
        heading: "ماذا يشمل نظام ERP؟",
        intro: "لا تحتاج كل الأقسام من أول يوم. هذه الأقسام الأساسية، ونختار منها معك نقطة البداية.",
        items: [
          { title: "المبيعات وعروض الأسعار", text: "عرض سعر يتحول إلى أمر بيع ثم فاتورة، مع حدود للخصم وموافقة المدير عند تجاوزها." },
          { title: "المخازن والأصناف", text: "رصيد لكل مخزن، وتحويلات بين الفروع، وجرد، وتنبيه عند اقتراب الصنف من النفاد." },
          { title: "المشتريات والموردون", text: "طلب شراء وموافقة واستلام، مع رصيد كل مورد ومواعيد السداد." },
          { title: "الحسابات والمصروفات والخزينة", text: "حركة الخزينة والبنك، وأرصدة العملاء والموردين، والمصروفات حسب الفرع أو البند." },
          { title: "الصلاحيات وسجل النشاط", text: "كل موظف يرى ما يخص دوره فقط، والعمليات المهمة مسجلة باسم من نفذها ووقتها." },
          { title: "لوحة المالك والتقارير", text: "مبيعات اليوم، والرصيد، والمستحقات، والأصناف الراكدة في شاشة واحدة من الكمبيوتر أو الموبايل." },
        ],
      },
      example: {
        heading: "مثال توضيحي: أوردر واحد داخل النظام",
        text: [
          "تخيل شركة توزيع عندها مخزنان، ومندوب يسجل أوردراً لعميل. قبل النظام يتصل المندوب بالمخزن ليسأل عن الرصيد، ثم يرسل الطلب للحسابات على الواتساب.",
          "بعد النظام يرى المندوب الرصيد المتاح في كل مخزن ومديونية العميل قبل التأكيد. وعند الموافقة يُحجز الرصيد، ويصل إذن الصرف للمخزن، وتظهر الفاتورة في الحسابات دون كتابتها مرة ثانية.",
        ],
      },
      compare: {
        heading: "ERP مخصص أم برنامج جاهز؟",
        intro: "الجاهز ليس اختياراً سيئاً. الفرق في مدى قربه من طريقة شغلك.",
        columns: ["المقارنة", "برنامج جاهز", "نظام مخصص"],
        rows: [
          ["بداية الاستخدام", "أسرع، لأن البرنامج موجود بالفعل", "على مراحل، تبدأ بقسم واحد"],
          ["خطوات العمل", "شركتك تتكيف مع خطوات البرنامج", "النظام يُبنى على خطوات شركتك"],
          ["التكلفة", "غالباً اشتراك أو رخصة حسب المستخدمين", "تكلفة بناء على مراحل حسب النطاق، ثم استضافة ودعم"],
          ["الربط", "ما يتيحه البرنامج وإضافاته", "ربط بالأنظمة التي توفر واجهة API"],
          ["الأنسب عندما", "شغلك قريب من الشكل المعتاد", "عندك خطوات أو موافقات لا يغطيها الجاهز"],
        ],
      },
      notFit: {
        heading: "متى لا ننصحك بنظام ERP مخصص؟",
        items: [
          "لو نشاطك بسيط وشغلك يشبه أغلب الشركات، فبرنامج جاهز قد يكفيك وسيكون أسرع.",
          "لو خطوات العمل نفسها ما زالت تتغير كل أسبوع، فالأفضل تثبيتها أولاً.",
          "لو لا يوجد شخص من شركتك يتابع المشروع ويراجع الشاشات معنا.",
        ],
      },
      start: {
        heading: "كيف نبدأ؟",
        items: [
          { title: "نفهم الدورة", text: "نراجع معك رحلة الأوردر من أول طلب العميل حتى التحصيل، ومعها الشيتات والبرامج المستخدمة." },
          { title: "نحدد أول مرحلة", text: "نكتب نطاق المرحلة الأولى وما الذي ستستلمه فيها، قبل بدء البرمجة." },
          { title: "نبني ونجرب ببياناتك", text: "تراجع الشاشات، ثم تجرب النظام ببيانات من شغلك، وندرب كل موظف حسب دوره." },
          { title: "نضيف الباقي", text: "بعد استقرار أول قسم نضيف التالي على نفس النظام ونفس البيانات." },
        ],
      },
      faqs: [
        { question: "كم تكلفة برمجة نظام ERP في مصر؟", answer: "لا يوجد رقم واحد يناسب كل الشركات. التكلفة تتحدد حسب عدد الأقسام، وتعقيد الخطوات والموافقات، والأنظمة المطلوب الربط معها، وحجم البيانات القديمة المطلوب نقلها. بعد مكالمة قصيرة نرسل لك عرضاً مكتوباً بالنطاق والمراحل، والبدء بقسم واحد يجعل المرحلة الأولى أصغر." },
        { question: "كم يستغرق بناء نظام ERP مخصص؟", answer: "لا توجد مدة واحدة. المدة تتحدد بعدد الأقسام، وتعقيد خطوات العمل والصلاحيات، والربط المطلوب، وحالة البيانات القديمة. لذلك نبدأ بقسم واحد ونتفق على مدته كتابةً قبل البدء، ثم نضيف الباقي على مراحل." },
        { question: "ما أول قسم نبدأ به في نظام ERP؟", answer: "ابدأ بالقسم الذي يسبب أكبر مشكلة يومية. في شركات التجارة والتوزيع يكون غالباً المخازن والمبيعات، وفي شركات الخدمات قد يكون عروض الأسعار ومتابعة العملاء. بعد استقراره تُضاف الحسابات أو المشتريات على نفس النظام." },
        { question: "هل يعمل النظام مع أكثر من فرع ومخزن؟", answer: "نعم. النظام يعمل من المتصفح، فتستخدم الفروع والمخازن نفس البيانات في نفس الوقت. ولكل مستخدم صلاحيات تحدد الفرع أو المخزن الذي يراه ويعدّل عليه." },
        { question: "هل يمكن نقل بياناتنا من Excel أو من برنامج قديم؟", answer: "غالباً نعم. ننظف البيانات ونراجع المكرر والناقص، ثم نطابقها مع شكل النظام الجديد. تراجع أنت عينة منها قبل التشغيل، ولهذا نبدأ هذه الخطوة مبكراً." },
        { question: "ما الفرق بين نظام ERP وبرنامج الحسابات؟", answer: "برنامج الحسابات يسجل القيود والفواتير والخزينة. نظام ERP يربط الحسابات بما يحدث قبلها: عرض السعر، والأوردر، وحركة المخزن، والشراء، والموافقات. لو مشكلتك في الحسابات فقط، فبرنامج حسابات جاهز قد يكفيك." },
        { question: "من يملك بيانات النظام؟", answer: "بيانات شركتك ملك لك دائماً ويمكنك تصديرها في أي وقت. ونكتب في العقد صلاحيات الدخول وطريقة التصدير ونطاق الدعم قبل بدء التطوير." },
      ],
      whatsappText: "السلام عليكم، محتاج نظام ERP لشركتي. نشاطنا: ",
      reading: reading("ar", COST, CHOOSE),
    },
    en: {
      name: "Custom ERP system",
      metaTitle: "Custom ERP Development Company in Egypt | ETQAN",
      metaDescription: "ETQAN builds custom ERP systems in Egypt for sales, inventory, purchasing, accounts and cash. Start with one module, in Arabic and English. Tell us how you work.",
      h1: "Custom ERP system development in Egypt",
      answer: "A custom ERP is one system for sales, inventory, purchasing, accounts and cash, built around the steps your company already follows. ETQAN is a software company in 6th of October City, Giza, that builds these systems for companies in Egypt and works remotely with companies in the Gulf. We start with the module that causes the most daily trouble, then add the rest in phases.",
      card: "Sales, inventory, purchasing, accounts and cash in one system, built around your company's steps.",
      signs: {
        heading: "When does a company need an ERP system?",
        items: [
          "Every department has its own spreadsheet, and the numbers disagree at month end.",
          "The same invoice is typed once in sales, again in the warehouse and again in accounts.",
          "The owner has to ask several people to learn today's sales and cash balance.",
          "Discounts and approvals happen by phone or chat, with no record of who agreed.",
          "Your current software misses a key step, so your team finishes it outside the system.",
        ],
      },
      modules: {
        heading: "What does an ERP system include?",
        intro: "You don't need every module on day one. These are the core ones, and we choose the starting point with you.",
        items: [
          { title: "Sales and quotations", text: "A quote becomes a sales order, then an invoice, with discount limits and manager approval above them." },
          { title: "Inventory and warehouses", text: "Stock per warehouse, transfers between branches, stock counts and low-stock alerts." },
          { title: "Purchasing and suppliers", text: "Purchase request, approval and receiving, with each supplier's balance and due dates." },
          { title: "Accounts, expenses and cash", text: "Cash and bank movements, customer and supplier balances, and expenses by branch or category." },
          { title: "Permissions and activity log", text: "Each person sees only what their role needs, and key actions are logged with a name and time." },
          { title: "Owner dashboard and reports", text: "Today's sales, cash, receivables and slow-moving items on one screen, on desktop or phone." },
        ],
      },
      example: {
        heading: "Illustrative example: one order through the system",
        text: [
          "Picture a distributor with two warehouses and a sales rep taking an order. Without a system, the rep calls the warehouse to ask about stock, then sends the order to accounts on WhatsApp.",
          "With an ERP, the rep sees available stock in each warehouse and the customer's balance before confirming. Once approved, the stock is reserved, the warehouse gets the picking order, and the invoice appears in accounts without being typed again.",
        ],
      },
      compare: {
        heading: "Custom ERP or off-the-shelf ERP software?",
        intro: "Ready-made software isn't a bad choice. What matters is how closely it matches the way you work.",
        columns: ["Compare", "Off-the-shelf", "Custom"],
        rows: [
          ["Getting started", "Faster, because the product already exists", "In phases, starting with one module"],
          ["Workflow", "Your company adapts to the software", "The software is built on your steps"],
          ["Cost", "Usually a subscription or licence per user", "A build cost by phase and scope, then hosting and support"],
          ["Integrations", "Whatever the product and its add-ons allow", "Systems that offer an API"],
          ["Best when", "Your work follows the usual pattern", "You have steps or approvals ready tools don't cover"],
        ],
      },
      notFit: {
        heading: "When is a custom ERP the wrong choice?",
        items: [
          "Your business is simple and works like most others: ready-made software may be enough, and quicker.",
          "Your process still changes every week: settle it first.",
          "Nobody on your side can follow the project and review the screens with us.",
        ],
      },
      start: {
        heading: "How do we start?",
        items: [
          { title: "Map the cycle", text: "We follow an order with you from request to payment, including the spreadsheets and tools behind it." },
          { title: "Fix the first phase", text: "We write down the scope of phase one and what you will receive before development starts." },
          { title: "Build and test on your data", text: "You review the screens, try the system with your own data, and we train each person by role." },
          { title: "Add the rest", text: "Once the first module is stable, the next one goes on the same system and the same data." },
        ],
      },
      faqs: [
        { question: "How much does a custom ERP system cost in Egypt?", answer: "There is no single figure that fits every company. Cost depends on the number of modules, how complex the steps and approvals are, the systems to integrate and how much old data has to be moved. After a short call we send a written quote with the scope and phases, and starting with one module keeps the first phase smaller." },
        { question: "How long does it take to build a custom ERP?", answer: "There is no single duration. It depends on the number of modules, how complex your steps and permissions are, the integrations you need, and the state of your old data. So we start with one module, agree its timeline in writing before work begins, and add the rest in phases." },
        { question: "Which ERP module should we start with?", answer: "Start with the one that causes the most daily trouble. For trading and distribution companies that is often inventory and sales; for service companies it may be quotations and customer follow-up. Accounts or purchasing can then be added on the same system." },
        { question: "Does the ERP work across several branches and warehouses?", answer: "Yes. The system runs in the browser, so branches and warehouses use the same data at the same time. Each user's permissions set which branch or warehouse they can see and edit." },
        { question: "Can you move our data from Excel or an old system?", answer: "Usually, yes. We clean the data, review duplicates and gaps, and match it to the new structure. You check a sample before going live, which is why this step starts early." },
        { question: "What is the difference between ERP and accounting software?", answer: "Accounting software records entries, invoices and cash. An ERP links accounts to what happens before them: the quote, the order, the stock movement, the purchase and the approvals. If your only problem is accounting, a ready-made accounting package may be enough." },
        { question: "Who owns the data in the system?", answer: "Your business data always belongs to you, and you can export it at any time. Access, export and the support scope are written into the contract before development starts." },
      ],
      whatsappText: "Hello, I'm looking for an ERP system for my company. Our business is: ",
      reading: reading("en", COST, CHOOSE),
    },
  },
};

const CRM: Solution = {
  slug: "crm-development",
  copy: {
    ar: {
      name: "نظام CRM مخصص",
      metaTitle: "برمجة CRM مخصص لمتابعة العملاء والواتساب | إتقان",
      metaDescription: "برنامج CRM عربي مبني على خطوات البيع عندك: ملف لكل عميل، وعروض أسعار، ومواعيد متابعة، ومحادثات واتساب مربوطة بالموظف المسؤول. احكِ لنا كيف تتابع عملاءك.",
      h1: "برنامج CRM لمتابعة العملاء، مبني على طريقة بيعك",
      answer: "برنامج CRM هو نظام لإدارة العملاء يحفظ بيانات كل عميل ومحادثاته وعروض أسعاره وموعد متابعته القادم في مكان واحد. إتقان تبني نظام CRM عربياً مخصصاً للشركات في مصر، بمراحل البيع التي يستخدمها فريقك فعلاً، ومربوطاً بالواتساب، حتى لا يضيع عميل لأن المتابعة كانت على موبايل موظف واحد.",
      card: "ملف لكل عميل، وعروض أسعار، ومواعيد متابعة، ومحادثات واتساب محفوظة عند الشركة.",
      signs: {
        heading: "متى تحتاج شركتك برنامج CRM؟",
        items: [
          "العميل يسأل ثم يختفي، ولا أحد يعرف من كان المفروض يتابعه.",
          "محادثات العملاء على موبايلات الموظفين، وتخرج معهم عندما يتركون الشركة.",
          "عروض الأسعار ملفات متفرقة، ولا تعرف أيها ينتظر الرد.",
          "موظفان يتواصلان مع نفس العميل بسعرين مختلفين.",
          "تصرف على الإعلانات ولا تعرف أي مصدر يجلب عملاء يشترون.",
        ],
      },
      modules: {
        heading: "ماذا يفعل نظام إدارة العملاء؟",
        intro: "نبنيه على مراحل البيع عندك وبالأسماء التي يستخدمها فريقك.",
        items: [
          { title: "ملف واحد لكل عميل", text: "بياناته ومصدره ومحادثاته وطلباته السابقة، مع كشف الرقم المكرر قبل تسجيله." },
          { title: "مراحل البيع", text: "من عميل جديد إلى عرض سعر إلى تعاقد، مع سبب واضح لكل صفقة لم تكتمل." },
          { title: "مواعيد المتابعة", text: "كل عميل مفتوح له خطوة قادمة وموعد ومسؤول، وتنبيه عند التأخير." },
          { title: "عروض الأسعار", text: "عرض من قالب شركتك، برقم وتاريخ وحالة: أُرسل، قيد المراجعة، مقبول." },
          { title: "واتساب داخل ملف العميل", text: "عبر منصة واتساب للأعمال، فتُحفظ المحادثة وتُوزع على الموظف المسؤول." },
          { title: "تقارير المدير", text: "عدد العملاء في كل مرحلة، والمتأخر متابعتهم، ونتيجة كل مصدر وكل موظف." },
        ],
      },
      example: {
        heading: "مثال توضيحي: عميل جاء من إعلان",
        text: [
          "تخيل شركة تجهيزات يصلها عميل على الواتساب يسأل عن سعر. الموظف يرد ويقول «هبعتلك العرض»، ثم ينشغل بعميل آخر.",
          "في النظام يُسجل العميل بمصدره ويُسند إلى موظف، وتُضاف خطوة «إرسال العرض» بموعد. إذا مر الموعد يظهر العميل في قائمة المتأخرين عند الموظف والمدير، فلا تعتمد المتابعة على الذاكرة.",
        ],
      },
      compare: {
        heading: "CRM مخصص أم CRM جاهز؟",
        intro: "شركات كثيرة يكفيها CRM جاهز. المخصص له وقته.",
        columns: ["المقارنة", "CRM جاهز", "CRM مخصص"],
        rows: [
          ["مراحل البيع", "مراحل جاهزة تعدّل فيها بحدود", "مراحل شركتك وشروط الانتقال بينها"],
          ["اللغة", "تختلف جودة العربية من برنامج لآخر", "واجهة عربية من اليمين لليسار، ومعها الإنجليزية"],
          ["الدفع", "غالباً اشتراك لكل مستخدم", "تكلفة بناء حسب النطاق، ثم استضافة ودعم"],
          ["بعد البيع", "يتوقف غالباً عند إغلاق الصفقة", "يمكن أن تتحول الصفقة إلى أوردر وفاتورة وحركة مخزن"],
          ["الأنسب عندما", "فريق صغير ومراحل بيع بسيطة", "خطوات خاصة، أو ربط مع نظام داخلي"],
        ],
      },
      notFit: {
        heading: "متى يكفيك برنامج جاهز؟",
        items: [
          "لو عدد العملاء قليل وشخص واحد يتابعهم، فشيت منظم أو CRM جاهز بسيط يكفي.",
          "لو كل ما تحتاجه مراحل بيع معتادة وتذكير بالمتابعة.",
          "لو الفريق لن يسجل المتابعات. لا يوجد نظام يحل ذلك وحده، ونفضل أن نتفق على طريقة العمل أولاً.",
        ],
      },
      start: {
        heading: "كيف نبدأ؟",
        items: [
          { title: "نرسم رحلة العميل", text: "من أول رسالة حتى التعاقد، ومن المسؤول عن كل خطوة." },
          { title: "نجمع البيانات الحالية", text: "الشيتات وجهات الاتصال، مع حذف المكرر قبل نقله." },
          { title: "نشغل المتابعة أولاً", text: "ملف العميل والمراحل والمواعيد، حتى يستفيد الفريق مبكراً." },
          { title: "نضيف الواتساب والعروض", text: "بعد ثبات الأساس نربط الواتساب وعروض الأسعار والتقارير." },
        ],
      },
      faqs: [
        { question: "كم سعر برنامج CRM في مصر؟", answer: "البرنامج الجاهز يُحسب غالباً باشتراك حسب عدد المستخدمين. أما CRM المخصص فتتحدد تكلفته حسب مراحل البيع، والربط مع الواتساب أو أنظمة أخرى، والتقارير، والبيانات المطلوب نقلها. نرسل لك عرضاً مكتوباً بعد مكالمة قصيرة، ونقول لك بوضوح إذا كان الجاهز يكفيك." },
        { question: "كم يستغرق بناء برنامج CRM مخصص؟", answer: "تتحدد المدة بعدد مراحل البيع والصلاحيات، والربط مع الواتساب أو أنظمة أخرى، والتقارير، وحالة بيانات العملاء الحالية. نبدأ بملف العميل والمتابعة، ونتفق على مدة هذه المرحلة كتابةً قبل البدء، ثم نضيف الباقي." },
        { question: "هل يمكن ربط CRM بالواتساب؟", answer: "نعم، عبر منصة واتساب للأعمال (WhatsApp Business API) من خلال Meta أو مزود معتمد. تُحفظ المحادثة في ملف العميل وتُسند إلى الموظف المسؤول. الرسائل التي تبدأها الشركة تحتاج قوالب توافق عليها Meta، وموافقة العميل على استقبالها، ولمنصة واتساب رسوم مستقلة." },
        { question: "هل تبقى بيانات العملاء إذا ترك الموظف الشركة؟", answer: "نعم. بيانات العميل ومتابعاته محفوظة في نظام الشركة وليس على موبايل الموظف. عند مغادرته يُغلق حسابه ويُنقل عملاؤه إلى زميل مع كل السجل السابق." },
        { question: "هل يستطيع المندوب استخدام النظام من الموبايل؟", answer: "نعم، يعمل النظام من متصفح الموبايل بنفس الصلاحيات. ويمكن إضافة تطبيق موبايل في مرحلة لاحقة إذا احتاج الشغل إليه." },
        { question: "هل يرى كل موظف عملاء زملائه؟", answer: "أنت من يحدد. يمكن أن يرى الموظف عملاءه فقط، ويرى مدير الفريق عملاء فريقه، وترى الإدارة الكل. ويمكن قصر التصدير والحذف على المدير." },
        { question: "هل يمكن أن يكون CRM جزءاً من نظام ERP؟", answer: "نعم. عند ربطهما تتحول الصفقة المقبولة إلى أمر بيع وفاتورة دون إعادة كتابة. ويمكن البدء بنظام CRM وحده وإضافة المبيعات والمخازن لاحقاً على نفس النظام." },
      ],
      whatsappText: "السلام عليكم، محتاج برنامج CRM لمتابعة العملاء. نشاطنا: ",
      reading: reading("ar", COST, CHOOSE),
    },
    en: {
      name: "Custom CRM system",
      metaTitle: "Custom CRM Development in Egypt with WhatsApp | ETQAN",
      metaDescription: "A custom CRM built on your own sales steps: one record per customer, quotations, follow-up dates and WhatsApp chats linked to the right person. Arabic and English.",
      h1: "Custom CRM development, built on how you sell",
      answer: "A CRM is a customer management system that keeps each customer's details, conversations, quotations and next follow-up in one place. ETQAN builds custom CRM systems for companies in Egypt, in Arabic and English, using the sales stages your team already works with and connected to WhatsApp, so no lead is lost because its follow-up lived on one person's phone.",
      card: "One record per customer, quotations, follow-up dates and WhatsApp chats that stay with the company.",
      signs: {
        heading: "When does a company need a CRM?",
        items: [
          "Leads ask once and disappear, and nobody knows who was meant to follow up.",
          "Customer chats sit on employees' phones and leave when they do.",
          "Quotations are scattered files, and you can't tell which ones await a reply.",
          "Two people contact the same customer with two different prices.",
          "You pay for ads but don't know which source brings customers who buy.",
        ],
      },
      modules: {
        heading: "What does a customer management system do?",
        intro: "We build it on your own sales stages, with the names your team already uses.",
        items: [
          { title: "One record per customer", text: "Details, source, conversations and past orders, with duplicate numbers caught before they are saved." },
          { title: "Sales stages", text: "From new lead to quotation to contract, with a clear reason for every deal that didn't close." },
          { title: "Follow-up dates", text: "Every open customer has a next step, a date and an owner, with an alert when it is late." },
          { title: "Quotations", text: "Quotes from your own template, each with a number, date and status: sent, under review, accepted." },
          { title: "WhatsApp in the customer record", text: "Through the WhatsApp Business Platform, chats are saved and assigned to the right person." },
          { title: "Manager reports", text: "Customers at each stage, overdue follow-ups, and results by source and by salesperson." },
        ],
      },
      example: {
        heading: "Illustrative example: a lead from an ad",
        text: [
          "Picture a fit-out company that gets a WhatsApp message asking for a price. The salesperson replies \"I'll send you the quote\", then gets busy with someone else.",
          "In the CRM the lead is saved with its source, assigned to a person, and given a \"send quote\" step with a date. If the date passes, the lead shows on the overdue list for both the salesperson and the manager, so follow-up no longer depends on memory.",
        ],
      },
      compare: {
        heading: "Custom CRM or ready-made CRM?",
        intro: "A ready-made CRM is enough for many companies. Custom has its moment.",
        columns: ["Compare", "Ready-made CRM", "Custom CRM"],
        rows: [
          ["Sales stages", "Preset stages you can adjust within limits", "Your stages and the rules between them"],
          ["Language", "Arabic quality varies between products", "Right-to-left Arabic interface, plus English"],
          ["Payment", "Usually a subscription per user", "A build cost by scope, then hosting and support"],
          ["After the sale", "Often stops when the deal closes", "A deal can become an order, an invoice and a stock movement"],
          ["Best when", "A small team with simple stages", "Your own steps, or a link to an internal system"],
        ],
      },
      notFit: {
        heading: "When is a ready-made CRM enough?",
        items: [
          "You have few customers and one person follows them: a tidy sheet or a simple CRM will do.",
          "All you need is standard sales stages and follow-up reminders.",
          "The team won't record follow-ups. No software fixes that alone, so we would agree on the way of working first.",
        ],
      },
      start: {
        heading: "How do we start?",
        items: [
          { title: "Draw the customer journey", text: "From first message to contract, and who owns each step." },
          { title: "Gather current data", text: "Spreadsheets and contacts, with duplicates removed before the move." },
          { title: "Launch follow-up first", text: "Customer records, stages and dates, so the team benefits early." },
          { title: "Add WhatsApp and quotes", text: "Once the base is stable we connect WhatsApp, quotations and reports." },
        ],
      },
      faqs: [
        { question: "How much does a CRM system cost in Egypt?", answer: "Ready-made CRMs are usually charged as a subscription per user. A custom CRM depends on your sales stages, the WhatsApp or other integrations, the reports and the data to be moved. We send a written quote after a short call, and we tell you plainly if a ready-made product is enough." },
        { question: "How long does it take to build a custom CRM?", answer: "It depends on your sales stages and permissions, the WhatsApp or other integrations, the reports, and the state of your customer data. We start with customer records and follow-up, agree that phase's timeline in writing before work begins, and add the rest later." },
        { question: "Can the CRM connect to WhatsApp?", answer: "Yes, through the WhatsApp Business API, via Meta or an approved provider. Conversations are saved in the customer record and assigned to the right person. Messages the company starts need templates approved by Meta and the customer's consent, and the WhatsApp platform has its own separate charges." },
        { question: "Do we keep customer data when an employee leaves?", answer: "Yes. Customer details and follow-ups are stored in the company's system, not on the employee's phone. When someone leaves, their account is closed and their customers move to a colleague with the full history." },
        { question: "Can sales reps use it on their phones?", answer: "Yes, the system runs in the phone browser with the same permissions. A mobile app can be added in a later phase if the work needs one." },
        { question: "Can employees see each other's customers?", answer: "That is your decision. A salesperson can see only their own customers, a team leader the team's, and management everything. Exporting and deleting can be limited to managers." },
        { question: "Can the CRM be part of an ERP?", answer: "Yes. When they are connected, an accepted deal becomes a sales order and an invoice without retyping. You can start with the CRM alone and add sales and inventory later on the same system." },
      ],
      whatsappText: "Hello, I'm looking for a CRM to follow up our customers. Our business is: ",
      reading: reading("en", COST, CHOOSE),
    },
  },
};

const INVENTORY: Solution = {
  slug: "inventory-sales-system",
  copy: {
    ar: {
      name: "سيستم مخازن ومبيعات",
      metaTitle: "سيستم مخازن ومبيعات مخصص لشركتك في مصر | إتقان",
      metaDescription: "برنامج مخازن ومبيعات مبني على شغلك: رصيد كل مخزن، وفواتير، وموردين وعملاء وخزينة، وجرد وتنبيه بالنواقص. يعمل أونلاين بين الفروع. احكِ لنا عن مخزنك.",
      h1: "سيستم مخازن ومبيعات على مقاس شغلك",
      answer: "سيستم المخازن والمبيعات هو برنامج يخصم من المخزون مع كل فاتورة بيع، ويضيف إليه مع كل استلام من المورد، فيكون الرصيد أمامك أولاً بأول. إتقان تبني برامج مخازن مخصصة للشركات في مصر، لمخزن واحد أو عدة مخازن وفروع، ومعها حسابات العملاء والموردين والخزينة. ويمكن أن يكبر السيستم لاحقاً إلى نظام ERP كامل.",
      card: "رصيد كل مخزن، والفواتير، والموردون والعملاء والخزينة، والجرد وتنبيه النواقص.",
      signs: {
        heading: "علامات أن شيت المخزن لم يعد يكفي",
        items: [
          "الشيت يقول إن الصنف موجود، والمخزن يقول إنه انتهى.",
          "تبيع صنفاً ثم تكتشف أنه محجوز لعميل آخر.",
          "تعرف بالنواقص عندما يطلبها عميل، وليس قبل ذلك.",
          "البضاعة تتحرك بين الفروع بدون ورقة أو تسجيل.",
          "الجرد يوقف الشغل، والفروق لا يعرف أحد سببها.",
        ],
      },
      modules: {
        heading: "ماذا يشمل برنامج المخازن والمبيعات؟",
        intro: "نبدأ بحركة الصنف الأساسية، ثم نضيف ما يحتاجه نشاطك.",
        items: [
          { title: "الأصناف والوحدات", text: "كود لكل صنف، ووحدات مثل القطعة والكرتونة، ومقاسات أو ألوان عند الحاجة." },
          { title: "أكثر من مخزن وفرع", text: "رصيد مستقل لكل مكان، وتحويل يُسجل عند الخروج ويُؤكد عند الاستلام." },
          { title: "فواتير البيع والمرتجعات", text: "الفاتورة تخصم من الرصيد، والمرتجع يعيده بعد تحديد حالته." },
          { title: "المشتريات والموردون", text: "أمر شراء واستلام كامل أو جزئي، وحساب واضح لكل مورد." },
          { title: "العملاء والخزينة", text: "البيع النقدي والآجل، والتحصيل، ورصيد كل عميل وحركة الخزينة." },
          { title: "الجرد والتنبيهات", text: "جرد كامل أو لجزء من المخزن، وتسجيل سبب كل فرق، وحد أدنى لكل صنف." },
        ],
      },
      example: {
        heading: "مثال توضيحي: تاجر جملة بمخزنين",
        text: [
          "تخيل تاجر أدوات منزلية عنده مخزن رئيسي ومخزن في المحل. ينقل العامل عشر كراتين إلى المحل، ثم ينسى الموظف تعديل الشيت، فيظهر الرصيد زائداً في مكان وناقصاً في مكان آخر.",
          "في السيستم يُسجل التحويل من الموبايل، وتبقى الكمية «في الطريق» حتى يؤكد المحل استلامها. لو وصلت تسع كراتين يظهر الفرق في نفس اليوم، ومعه اسم من سجل الخروج ومن استلم.",
        ],
      },
      compare: {
        heading: "شيت Excel أم برنامج جاهز أم سيستم مخصص؟",
        intro: "كل اختيار منها مناسب لحجم معين من الشغل.",
        columns: ["الاختيار", "يناسبك عندما", "تتعب معه عندما"],
        rows: [
          ["شيت Excel", "أصناف قليلة وشخص واحد يسجل", "يعدّل أكثر من شخص، أو عندك أكثر من مخزن"],
          ["برنامج مخازن جاهز", "بيع وشراء وجرد بالشكل المعتاد", "عندك وحدات أو تسعير أو موافقات لا يدعمها"],
          ["سيستم مخصص", "خطواتك مختلفة، أو تحتاج ربطاً بالمتجر أو نظام آخر", "تحتاج شيئاً جاهزاً للاستخدام غداً"],
        ],
      },
      notFit: {
        heading: "متى لا تحتاج سيستم مخصص؟",
        items: [
          "محل واحد يبيع بالكاشير بشكل معتاد: برنامج نقاط بيع جاهز سيكون أسرع لك.",
          "تحتاج برنامجاً يعمل بالكامل بدون إنترنت: أنظمتنا تعمل عبر الويب وتحتاج اتصالاً.",
          "الأصناف بلا أكواد أو أسماء موحدة: نبدأ بترتيبها قبل أي برمجة.",
        ],
      },
      start: {
        heading: "كيف نبدأ؟",
        items: [
          { title: "نمشي مع البضاعة", text: "من استلامها من المورد حتى خروجها للعميل، ونسجل من يفعل ماذا." },
          { title: "ننظف قائمة الأصناف", text: "نوحد الأسماء والأكواد والوحدات قبل نقلها من الشيت." },
          { title: "جرد افتتاحي", text: "نبدأ السيستم برصيد حقيقي، لأن أي رقم خطأ في البداية سيستمر معك." },
          { title: "نشغل مخزناً أولاً", text: "نثبت الشغل في مخزن واحد، ثم ننقل نفس الطريقة إلى الباقي." },
        ],
      },
      faqs: [
        { question: "كم سعر برنامج مخازن ومبيعات مخصص؟", answer: "يتحدد حسب عدد المخازن والمستخدمين، وتعقيد التسعير والوحدات، وهل تحتاج حسابات وخزينة أو ربطاً بمتجر. نرسل عرضاً مكتوباً بعد أن نفهم دورة المخزن. ولو كان برنامج جاهز يغطي شغلك سنقول لك ذلك." },
        { question: "هل يشمل السيستم حسابات الموردين والعملاء والخزينة؟", answer: "نعم، يمكن أن يشمل أرصدة العملاء والموردين، والبيع الآجل، والتحصيل، وحركة الخزينة والمصروفات. ويمكن تشغيل المخازن والمبيعات أولاً، ثم إضافة هذا الجزء في مرحلة تالية." },
        { question: "هل يعمل بالباركود؟", answer: "يمكن إضافة الباركود لتسجيل البيع والاستلام والجرد. نراجع معك الأجهزة المستخدمة وشكل الأكواد الحالية ضمن نطاق العمل، حتى نتأكد من توافقها قبل البناء." },
        { question: "كيف يعالج السيستم فروق الجرد؟", answer: "تُسجل الكمية الفعلية بجانب رصيد السيستم، ويُكتب سبب الفرق، ثم تُعتمد التسوية بصلاحية محددة. يبقى سجل بكل تعديل، فتعرف هل الفرق تالف أم مرتجع لم يُسجل أم خطأ في الاستلام." },
        { question: "هل يمكن نقل الأصناف من شيت Excel؟", answer: "نعم غالباً. نوحد الأسماء والأكواد ونحذف المكرر، ثم ننقل عينة تراجعها أنت قبل نقل الباقي. بعدها نعمل جرداً افتتاحياً حتى يبدأ الرصيد صحيحاً." },
        { question: "هل يمكن ربط المخزن بالمتجر الإلكتروني؟", answer: "نعم، إذا كانت منصة المتجر توفر واجهة API مثل Shopify وWooCommerce وسلة وزد. يخصم أوردر الموقع من نفس الرصيد الذي يبيع منه الفرع، فتقل فرصة بيع صنف غير موجود." },
      ],
      whatsappText: "السلام عليكم، محتاج سيستم مخازن ومبيعات. عدد المخازن: ",
      reading: reading("ar", STOCK, COST),
    },
    en: {
      name: "Inventory & sales system",
      metaTitle: "Custom Inventory & Sales System in Egypt | ETQAN",
      metaDescription: "A custom inventory and sales system for your warehouses and branches: live stock, invoices, suppliers, customers, cash, stock counts and low-stock alerts.",
      h1: "Inventory and sales system built around your stock",
      answer: "An inventory and sales system deducts stock with every sales invoice and adds it with every supplier delivery, so the balance you see is current. ETQAN builds custom inventory management systems for companies in Egypt, for one warehouse or several warehouses and branches, with customer, supplier and cash accounts. It can grow into a full ERP later.",
      card: "Stock per warehouse, invoices, suppliers, customers and cash, stock counts and low-stock alerts.",
      signs: {
        heading: "Signs your stock spreadsheet is no longer enough",
        items: [
          "The sheet says the item is there; the warehouse says it ran out.",
          "You sell an item, then find it was reserved for another customer.",
          "You learn about shortages when a customer asks, not before.",
          "Goods move between branches with nothing written down.",
          "Stock counts stop the work, and nobody can explain the differences.",
        ],
      },
      modules: {
        heading: "What does an inventory and sales system include?",
        intro: "We begin with the basic movement of an item, then add what your business needs.",
        items: [
          { title: "Items and units", text: "A code for each item, units such as piece and carton, and sizes or colours where needed." },
          { title: "Several warehouses and branches", text: "A separate balance for each place, with transfers logged on leaving and confirmed on arrival." },
          { title: "Sales invoices and returns", text: "An invoice deducts stock; a return puts it back once its condition is recorded." },
          { title: "Purchasing and suppliers", text: "Purchase orders, full or partial receiving, and a clear account for each supplier." },
          { title: "Customers and cash", text: "Cash and credit sales, collections, each customer's balance and cash movements." },
          { title: "Stock counts and alerts", text: "Count everything or one section, record the reason for each difference, and set minimum levels." },
        ],
      },
      example: {
        heading: "Illustrative example: a wholesaler with two stores",
        text: [
          "Picture a housewares wholesaler with a main warehouse and a stockroom in the shop. A worker moves ten cartons to the shop and nobody updates the sheet, so one place shows too much stock and the other too little.",
          "In the system the transfer is logged from a phone and stays \"in transit\" until the shop confirms it. If nine cartons arrive, the difference shows the same day, along with who sent them and who received them.",
        ],
      },
      compare: {
        heading: "Spreadsheet, ready-made software or a custom system?",
        intro: "Each one suits a certain size and kind of work.",
        columns: ["Option", "Suits you when", "Starts to hurt when"],
        rows: [
          ["Spreadsheet", "Few items and one person recording", "Several people edit it, or you have more than one warehouse"],
          ["Ready-made inventory software", "You buy, sell and count in the usual way", "You have units, pricing or approvals it doesn't support"],
          ["Custom system", "Your steps differ, or you need links to a store or another system", "You need something ready to use tomorrow"],
        ],
      },
      notFit: {
        heading: "When don't you need a custom system?",
        items: [
          "One shop with ordinary counter sales: a ready-made point of sale will be quicker.",
          "You need software that works fully offline: our systems are web-based and need a connection.",
          "Items have no consistent codes or names: we tidy those up before any development.",
        ],
      },
      start: {
        heading: "How do we start?",
        items: [
          { title: "Follow the goods", text: "From supplier delivery to the customer, noting who does what." },
          { title: "Clean the item list", text: "We unify names, codes and units before moving them out of the sheet." },
          { title: "Opening count", text: "The system starts from real stock, because a wrong opening number stays with you." },
          { title: "One warehouse first", text: "We settle the routine in one warehouse, then repeat it in the others." },
        ],
      },
      faqs: [
        { question: "How much does a custom inventory system cost?", answer: "It depends on the number of warehouses and users, how complex your units and pricing are, and whether you need accounts, cash or a store integration. We send a written quote once we understand your stock cycle. If a ready-made product covers your work, we will say so." },
        { question: "Does it cover suppliers, customers and cash?", answer: "Yes, it can include customer and supplier balances, credit sales, collections, cash movements and expenses. You can also launch inventory and sales first and add this part in the next phase." },
        { question: "Does it work with barcodes?", answer: "Barcodes can be added for sales, receiving and stock counts. We review your devices and current codes as part of the scope to confirm they are compatible before building." },
        { question: "How does the system handle stock differences?", answer: "The counted quantity is entered next to the system balance, a reason is recorded, and the adjustment is approved by someone with that permission. Every change is logged, so you can tell damage from an unrecorded return or a receiving mistake." },
        { question: "Can you import our items from Excel?", answer: "Usually, yes. We unify names and codes, remove duplicates, and import a sample for you to review before the rest. Then we do an opening count so balances start correct." },
        { question: "Can stock be connected to our online store?", answer: "Yes, if the store platform offers an API, such as Shopify, WooCommerce, Salla or Zid. Website orders then deduct from the same balance the branch sells from, which reduces the chance of selling something you don't have." },
      ],
      whatsappText: "Hello, I need an inventory and sales system. Number of warehouses: ",
      reading: reading("en", STOCK, COST),
    },
  },
};

const INTEGRATION: Solution = {
  slug: "store-inventory-whatsapp-integration",
  copy: {
    ar: {
      name: "ربط المتجر بالمخزون والواتساب",
      metaTitle: "ربط المتجر بالمخزون والواتساب: سيستم أوردرات | إتقان",
      metaDescription: "سيستم أوردرات يجمع طلبات الموقع والواتساب والفرع في شاشة واحدة، ويحدّث المخزون ويبلغ العميل بحالة الطلب. ربط شوبيفاي وووكومرس وسلة وزد حسب المتاح.",
      h1: "ربط المتجر الإلكتروني بالمخزون والواتساب",
      answer: "ربط المتجر بالمخزون والواتساب يعني أن أوردر الموقع والواتساب والفرع يدخل سيستم أوردرات واحداً، فيُخصم من نفس المخزون، ويعرف العميل حالة طلبه دون أن ينسخ موظف البيانات. إتقان تبني هذا الربط مع المنصات التي توفر واجهة API مثل Shopify وWooCommerce وسلة وزد، أو مع متجر نبنيه لك.",
      card: "أوردرات الموقع والواتساب والفرع في شاشة واحدة، ومخزون واحد، وحالة طلب تصل للعميل.",
      signs: {
        heading: "متى تحتاج سيستم أوردرات موحداً؟",
        items: [
          "موظف وظيفته نقل الأوردرات من الموقع والواتساب إلى شيت.",
          "بعت آخر قطعة في الفرع، والموقع ما زال يعرضها.",
          "العميل يسأل «الأوردر وصل فين؟» والرد يحتاج البحث في ثلاثة أماكن.",
          "أوردر ضاع لأن رسالته نزلت تحت رسائل أخرى.",
          "شركة الشحن لها كشف، والموقع له كشف، والتحصيل لا يطابق أياً منهما.",
        ],
      },
      modules: {
        heading: "ماذا نربط في سيستم واحد؟",
        intro: "ليس كل متجر يحتاج كل هذا. نختار الربط الذي يوقف أكبر قدر من العمل اليدوي.",
        items: [
          { title: "أوردرات المتجر", text: "تدخل تلقائياً بالأصناف والعنوان وطريقة الدفع، دون إعادة كتابة." },
          { title: "أوردرات الواتساب والفرع", text: "تُسجل في نفس الشاشة وبنفس الخطوات، مع معرفة مصدر كل أوردر." },
          { title: "مخزون واحد لكل القنوات", text: "البيع في أي قناة يخصم من نفس الرصيد، ثم يتحدث الرقم في المتجر." },
          { title: "حالة الأوردر", text: "جديد، مؤكد، يُجهز، خرج للشحن، تم التسليم، مرتجع. ولكل خطوة مسؤول." },
          { title: "رسائل الواتساب", text: "تأكيد الطلب وتحديث حالته عبر منصة واتساب للأعمال وبقوالب معتمدة." },
          { title: "الشحن والتحصيل", text: "إنشاء الشحنة ومطابقة التحصيل، مع شركات الشحن التي تتيح الربط." },
        ],
      },
      example: {
        heading: "مثال توضيحي: متجر ملابس يبيع من ثلاثة أماكن",
        text: [
          "تخيل متجراً عنده موقع وواتساب وفرع. آخر قطعة من مقاس معين بيعت في الفرع، وبعد ساعة طلبها عميل من الموقع، فاضطر الموظف للاعتذار.",
          "بعد الربط يخصم بيع الفرع من الرصيد المشترك ويتحدث الرقم على الموقع. قد يبقى فاصل قصير حسب المنصة، لذلك نتفق معك على كمية أمان للأصناف سريعة الحركة.",
        ],
      },
      compare: {
        heading: "تطبيق جاهز من المنصة أم ربط مخصص؟",
        intro: "سلة وزد وشوبيفاي عندها تطبيقات ربط جاهزة. جربها أولاً لو كان احتياجك بسيطاً.",
        columns: ["المقارنة", "تطبيق جاهز", "ربط مخصص"],
        rows: [
          ["التشغيل", "تركيب وإعداد من لوحة المتجر", "تحليل وبناء واختبار على مراحل"],
          ["رسائل حالة الطلب", "متاحة غالباً في التطبيقات الجاهزة", "حسب خطواتك، وتشمل أوردرات الواتساب والفرع"],
          ["أكثر من قناة ومخزن", "حسب ما يدعمه التطبيق", "قواعد خاصة لأولوية المخزن وحجز الكمية"],
          ["الربط بنظام داخلي", "محدود بالأنظمة التي يدعمها", "مع الأنظمة التي توفر API أو طريقة آمنة لتبادل البيانات"],
          ["الأنسب عندما", "متجر واحد ومخزن واحد", "قنوات متعددة أو نظام داخلي قائم"],
        ],
      },
      notFit: {
        heading: "متى لا تحتاج ربطاً مخصصاً؟",
        items: [
          "تبيع من المتجر فقط ومن مخزن واحد: أدوات المنصة نفسها تكفي غالباً.",
          "كل ما تريده رسالة تأكيد على الواتساب: تطبيق جاهز سيؤدي ذلك.",
          "المنصة أو البرنامج الحالي لا يتيح API ولا تصدير بيانات: نراجع البدائل معك قبل أي وعد.",
        ],
      },
      start: {
        heading: "كيف نبدأ؟",
        items: [
          { title: "نحصر القنوات", text: "من أين يأتي الأوردر، وأين يُسجل، ومن ينقله حالياً." },
          { title: "نفحص واجهات الربط", text: "نتأكد مما تتيحه منصة المتجر وشركة الشحن وواتساب قبل تحديد النطاق." },
          { title: "نربط المتجر والمخزون", text: "نشغل أول ربط ونقارن النتائج مع الطريقة القديمة عدة أيام." },
          { title: "نضيف الرسائل والشحن", text: "بعد ثبات الأرقام نضيف رسائل العميل والشحن والتقارير." },
        ],
      },
      faqs: [
        { question: "هل يمكن ربط شوبيفاي بالمخزون والواتساب؟", answer: "نعم. توفر Shopify واجهة API للأوردرات والمخزون، فيدخل الأوردر إلى السيستم ويتحدث الرصيد في الاتجاهين. أما رسائل العميل فتتم عبر منصة واتساب للأعمال، وتحتاج قوالب معتمدة وموافقة العميل." },
        { question: "هل يعمل الربط مع سلة وزد؟", answer: "المنصتان توفران واجهات API، لكن المتاح يختلف حسب المنصة والباقة والصلاحيات. لذلك نراجع حساب متجرك واحتياجك أولاً، ونكتب لك ما يمكن ربطه فعلاً قبل الاتفاق." },
        { question: "كيف أمنع بيع منتج غير موجود في المخزن؟", answer: "اجعل كل القنوات تخصم من رصيد واحد، واحجز الكمية عند تأكيد الأوردر، وحدد كمية أمان للأصناف سريعة الحركة. هذا يقلل المشكلة، لكن قد يبقى فاصل قصير في التحديث حسب سرعة كل منصة." },
        { question: "هل أحتاج WhatsApp Business API أم يكفي التطبيق؟", answer: "التطبيق يكفي للرد اليدوي من فريق صغير. تحتاج الـ API عندما يرسل السيستم رسائل تلقائية، أو يرد أكثر من موظف وتُحفظ المحادثات في ملف العميل. ولمنصة واتساب رسوم مستقلة عن تكلفة الربط." },
        { question: "هل أحتاج تغيير متجري الحالي؟", answer: "غالباً لا. إذا كانت المنصة توفر API نربط المتجر كما هو. نقترح التغيير فقط عندما تمنعك المنصة من خطوة أساسية، ونشرح السبب قبل أي قرار." },
        { question: "كم تكلفة ربط المتجر بالمخزون والواتساب؟", answer: "تعتمد على عدد القنوات والمخازن، وما تتيحه كل منصة، وهل يوجد نظام داخلي سنربط معه أم نبني شاشة الأوردرات. نرسل عرضاً مكتوباً بعد فحص الربط، ويمكن البدء بالمتجر والمخزون فقط." },
      ],
      whatsappText: "السلام عليكم، محتاج أربط المتجر بالمخزون والواتساب. المتجر على منصة: ",
      reading: reading("ar", ORDERS, STOCK),
    },
    en: {
      name: "Store, inventory & WhatsApp integration",
      metaTitle: "Store, Inventory & WhatsApp Integration | ETQAN",
      metaDescription: "One order system for your website, WhatsApp and branch: shared stock and order updates for customers. Shopify, WooCommerce, Salla and Zid through their APIs.",
      h1: "Connect your online store, inventory and WhatsApp",
      answer: "Connecting your store, inventory and WhatsApp means orders from the website, WhatsApp and the branch enter one order system, deduct from the same stock and keep the customer informed, without anyone copying data. ETQAN builds these integrations with platforms that offer an API, such as Shopify, WooCommerce, Salla and Zid, or with a store we build for you.",
      card: "Website, WhatsApp and branch orders on one screen, one stock balance, and order updates for customers.",
      signs: {
        heading: "When do you need one order management system?",
        items: [
          "Someone's job is to copy orders from the website and WhatsApp into a sheet.",
          "The branch sold the last piece, and the website still shows it.",
          "A customer asks where the order is, and the answer means searching three places.",
          "An order was lost because its message slid under newer ones.",
          "The courier has one list, the website another, and collections match neither.",
        ],
      },
      modules: {
        heading: "What do we connect in one system?",
        intro: "Not every store needs all of this. We pick the connections that remove the most manual work.",
        items: [
          { title: "Store orders", text: "They arrive automatically with items, address and payment method, with no retyping." },
          { title: "WhatsApp and branch orders", text: "Recorded on the same screen with the same steps, and each order shows its source." },
          { title: "One stock for all channels", text: "A sale anywhere deducts from the same balance, then the store's number is updated." },
          { title: "Order status", text: "New, confirmed, packing, shipped, delivered, returned, with someone responsible for each step." },
          { title: "WhatsApp messages", text: "Order confirmations and status updates through the WhatsApp Business Platform, with approved templates." },
          { title: "Shipping and collections", text: "Create shipments and match collections, with couriers that allow integration." },
        ],
      },
      example: {
        heading: "Illustrative example: a clothing store selling in three places",
        text: [
          "Picture a store with a website, WhatsApp and a branch. The last piece in one size sells in the branch, an hour later a customer orders it online, and the team has to apologise.",
          "Once connected, the branch sale deducts from the shared balance and the website number is updated. A short delay can remain depending on the platform, so we agree a safety quantity with you for fast-moving items.",
        ],
      },
      compare: {
        heading: "A ready app from the platform or a custom integration?",
        intro: "Salla, Zid and Shopify all have ready-made integration apps. Try those first if your need is simple.",
        columns: ["Compare", "Ready-made app", "Custom integration"],
        rows: [
          ["Setup", "Install and configure from the store dashboard", "Analysis, build and testing in phases"],
          ["Order status messages", "Often available in ready apps", "Follow your steps, including WhatsApp and branch orders"],
          ["Several channels and warehouses", "Depends on what the app supports", "Your own rules for warehouse priority and reserving stock"],
          ["Link to an internal system", "Limited to the systems it supports", "Systems with an API or a safe way to exchange data"],
          ["Best when", "One store and one warehouse", "Several channels, or an internal system already in use"],
        ],
      },
      notFit: {
        heading: "When don't you need a custom integration?",
        items: [
          "You sell only through the store, from one warehouse: the platform's own tools are usually enough.",
          "All you want is a WhatsApp confirmation: a ready-made app will do it.",
          "Your platform or software offers no API and no export: we go through the alternatives with you before promising anything.",
        ],
      },
      start: {
        heading: "How do we start?",
        items: [
          { title: "List the channels", text: "Where orders come from, where they are recorded and who moves them today." },
          { title: "Check the APIs", text: "We confirm what the store platform, courier and WhatsApp allow before fixing the scope." },
          { title: "Connect store and stock", text: "We run the first connection and compare it with the old way for several days." },
          { title: "Add messages and shipping", text: "Once the numbers hold, we add customer messages, shipping and reports." },
        ],
      },
      faqs: [
        { question: "Can Shopify be connected to inventory and WhatsApp?", answer: "Yes. Shopify offers an API for orders and inventory, so orders enter the system and stock is updated in both directions. Customer messages go through the WhatsApp Business Platform and need approved templates and the customer's consent." },
        { question: "Does the integration work with Salla and Zid?", answer: "Both platforms offer APIs, but what is available varies by platform, plan and permissions. We review your store account and needs first, and write down what can really be connected before we agree anything." },
        { question: "How do I stop selling products that are out of stock?", answer: "Make every channel deduct from one balance, reserve the quantity when an order is confirmed, and set a safety quantity for fast-moving items. This reduces the problem, though a short update delay can remain depending on each platform's speed." },
        { question: "Do I need the WhatsApp Business API, or is the app enough?", answer: "The app is enough for manual replies by a small team. You need the API when the system sends messages automatically, or when several people reply and chats are saved in the customer record. The WhatsApp platform's charges are separate from the integration cost." },
        { question: "Do I have to change my current store?", answer: "Usually not. If the platform offers an API, we connect the store as it is. We suggest a change only when the platform blocks an essential step, and we explain why before any decision." },
        { question: "How much does it cost to connect a store, inventory and WhatsApp?", answer: "It depends on the number of channels and warehouses, what each platform allows, and whether we connect to an existing internal system or build the order screen. We send a written quote after checking the integrations, and you can start with just the store and inventory." },
      ],
      whatsappText: "Hello, I want to connect my store to inventory and WhatsApp. My store platform is: ",
      reading: reading("en", ORDERS, STOCK),
    },
  },
};

export const SOLUTIONS: Solution[] = [ERP, CRM, INVENTORY, INTEGRATION];

export const getSolution = (slug: string) => SOLUTIONS.find((s) => s.slug === slug);
export const solutionPath = (slug: SolutionSlug) => `/services/${slug}`;

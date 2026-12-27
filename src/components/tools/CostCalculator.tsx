"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Script from "next/script";
import { useId, useMemo, useRef, useState, type FormEvent } from "react";
import { readAttribution, track } from "@/lib/analytics";
import { TURNSTILE_SITE_KEY } from "@/lib/site";
import {
  estimate, formatMoney, MARKET_CURRENCY,
  type Currency, type FeatureId, type Market, type ProjectType, type Size,
} from "@/lib/tools/pricing";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type T = Dictionary["tools"]["calc"];

const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") ?? "";

const TYPES: ProjectType[] = ["website", "app", "software", "design"];
const SIZES: Size[] = ["small", "medium", "large"];
const FEATURE_IDS: FeatureId[] = ["accounts", "payments", "admin", "bilingual", "integrations", "notifications", "ai"];
const MARKETS: Market[] = ["egypt", "saudi", "uae", "kuwait", "other"];
const CURRENCIES: Currency[] = ["USD", "SAR", "AED", "KWD", "EGP"];

/** Lead data stays in English so leads are comparable across languages. */
const EN_TYPE: Record<ProjectType, string> = { website: "Website / web store", app: "Mobile app", software: "Custom software", design: "UI/UX design" };
const EN_SIZE: Record<Size, string> = { small: "Small", medium: "Medium", large: "Large" };
const EN_MARKET: Record<Market, string> = { egypt: "Egypt", saudi: "Saudi Arabia", uae: "UAE", kuwait: "Kuwait", other: "Other" };
const EN_FEATURE: Record<FeatureId, string> = {
  accounts: "User accounts", payments: "Online payments", admin: "Admin dashboard", bilingual: "Arabic + English (RTL)",
  integrations: "Integrations", notifications: "Notifications", ai: "AI features",
};
const SERVICE_SLUG: Record<ProjectType, string> = {
  website: "web-development", app: "mobile-app-development", software: "custom-software-development", design: "ui-ux-design-branding",
};
/** Same buckets the contact form uses, picked from the low end of the estimate. */
const budgetBucket = (low: number) => (low < 3000 ? "Under $3,000" : low < 10000 ? "$3,000 – $10,000" : low < 30000 ? "$10,000 – $30,000" : "$30,000+");

const choiceBase =
  "flex cursor-pointer flex-col gap-1 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary/15 has-[:checked]:ring-1 has-[:checked]:ring-primary has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary";
const inputCls =
  "w-full border-b border-border bg-transparent py-3 text-base text-foreground placeholder:text-muted transition-colors focus:border-primary focus:outline-none";

function errorText(data: unknown, fallback: string): string {
  if (!data || typeof data !== "object") return fallback;
  const d = data as Record<string, unknown>;
  if (typeof d.detail === "string") return d.detail;
  return Object.values(d).flat().map(String).join(" ");
}

export default function CostCalculator({ t, locale, fallbackEmail, privacy }: { t: T; locale: Locale; fallbackEmail: string; privacy: { note: string; link: string } }) {
  const router = useRouter();
  const id = useId();
  const f = (n: string) => `${id}-${n}`;
  const started = useRef(false);

  const [type, setType] = useState<ProjectType>("software");
  const [size, setSize] = useState<Size>("small");
  const [features, setFeatures] = useState<FeatureId[]>([]);
  const [market, setMarket] = useState<Market>("egypt");
  const [currency, setCurrency] = useState<Currency>("EGP");
  const [status, setStatus] = useState<{ state: "idle" | "sending" } | { state: "error"; message: string }>({ state: "idle" });

  const markStart = () => {
    if (started.current) return;
    started.current = true;
    track("tool_start", { tool: "project_cost_calculator" });
  };

  const est = useMemo(() => estimate(type, size, features, market), [type, size, features, market]);
  const money = (usd: number) => formatMoney(usd, currency, locale);
  const [w0, w1] = est.weeks;
  const weeksText = w1 === null ? `${w0}+` : `${w0}–${w1}`;
  const rangeText = est.high === null ? `${t.result.from} ${money(est.low)}` : `${money(est.low)} – ${money(est.high)}`;
  const privacyHref = locale === "ar" ? "/ar/privacy" : "/privacy";

  const toggleFeature = (fid: FeatureId) => {
    markStart();
    setFeatures((cur) => (cur.includes(fid) ? cur.filter((x) => x !== fid) : [...cur, fid]));
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!v.email?.trim() && !v.phone?.trim()) {
      setStatus({ state: "error", message: t.lead.needContact });
      return;
    }
    const usdRange = est.high === null ? `from $${est.low.toLocaleString("en-US")}+` : `$${est.low.toLocaleString("en-US")} - $${est.high.toLocaleString("en-US")}`;
    const summary = [
      "Project cost calculator request",
      `Type: ${EN_TYPE[type]}`,
      `Size: ${EN_SIZE[size]}`,
      `Extras: ${features.length ? features.map((x) => EN_FEATURE[x]).join(", ") : "none"}`,
      `Market: ${EN_MARKET[market]}`,
      `Estimate (USD): ${usdRange}`,
      `Timeline: ${weeksText} weeks`,
      v.message?.trim() ? `Notes: ${v.message.trim()}` : "",
    ].filter(Boolean).join("\n");

    const body: Record<string, string> = {
      name: v.name,
      ...(v.email?.trim() ? { email: v.email.trim() } : {}),
      ...(v.phone?.trim() ? { phone: v.phone.trim() } : {}),
      ...readAttribution(),
      message: summary,
      project_type: EN_TYPE[type],
      budget_range: budgetBucket(est.low),
      service: SERVICE_SLUG[type],
      page_path: window.location.pathname,
      language: document.documentElement.lang || "en",
      subject: `Cost calculator: ${EN_TYPE[type]} (${EN_SIZE[size]}) from ${v.name}`.slice(0, 200),
    };
    const turnstile = v["cf-turnstile-response"];
    if (turnstile) body.cf_turnstile_response = turnstile;

    setStatus({ state: "sending" });
    try {
      const post = (payload: Record<string, string>) =>
        fetch(`${API_URL}/contact/`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      let res = await post(body);
      // Never lose a lead over the service link: retry without it if the API rejects the slug.
      if (res.status === 400) {
        const err = (await res.clone().json().catch(() => null)) as Record<string, unknown> | null;
        if (err && "service" in err) {
          const { service: _drop, ...rest } = body;
          void _drop;
          res = await post(rest);
        }
      }
      if (!res.ok) {
        track("contact_form_error", { form_id: "cost_calculator", status: res.status });
        setStatus({ state: "error", message: errorText(await res.json().catch(() => null), t.lead.generic) });
        return;
      }
      track("generate_lead", { form_id: "cost_calculator", tool: "project_cost_calculator", service: SERVICE_SLUG[type], budget_range: budgetBucket(est.low), language: body.language });
      form.reset();
      router.push(locale === "ar" ? "/ar/thank-you" : "/thank-you");
    } catch {
      setStatus({ state: "error", message: t.lead.network.replace("{email}", fallbackEmail) });
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12" onChange={markStart}>
      <div className="space-y-14 lg:col-span-7">
        {/* 1. Type */}
        <fieldset>
          <legend className="text-2xl font-medium tracking-[-0.02em] md:text-3xl"><span className="text-accent-text">01 </span>{t.step1}</legend>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {TYPES.map((k) => (
              <label key={k} className={choiceBase}>
                <input type="radio" name="type" value={k} checked={type === k} onChange={() => setType(k)} className="sr-only" />
                <span className="text-lg font-medium">{t.types[k].title}</span>
                <span className="text-sm text-muted">{t.types[k].text}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 2. Size */}
        <fieldset>
          <legend className="text-2xl font-medium tracking-[-0.02em] md:text-3xl"><span className="text-accent-text">02 </span>{t.step2}</legend>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {SIZES.map((s) => (
              <label key={s} className={choiceBase}>
                <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="sr-only" />
                <span className="text-lg font-medium">{t.sizes[s]}</span>
                <span className="text-sm text-muted">{t.sizeHints[type][s]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 3. Extras */}
        <fieldset>
          <legend className="text-2xl font-medium tracking-[-0.02em] md:text-3xl"><span className="text-accent-text">03 </span>{t.step3}</legend>
          <p className="mt-2 text-sm text-muted">{t.step3Hint}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {FEATURE_IDS.map((fid) => (
              <label key={fid} className={`${choiceBase} !flex-row items-center gap-3 !p-4`}>
                <input type="checkbox" checked={features.includes(fid)} onChange={() => toggleFeature(fid)} className="size-4 accent-[var(--primary)]" />
                <span className="text-base">{t.features[fid]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* 4. Market + currency */}
        <fieldset>
          <legend className="text-2xl font-medium tracking-[-0.02em] md:text-3xl"><span className="text-accent-text">04 </span>{t.step4}</legend>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {MARKETS.map((m) => (
              <label key={m} className={`${choiceBase} !p-4`}>
                <input
                  type="radio" name="market" value={m} checked={market === m} className="sr-only"
                  onChange={() => { setMarket(m); setCurrency(MARKET_CURRENCY[m]); }}
                />
                <span className="text-base font-medium">{t.market[m]}</span>
              </label>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <label htmlFor={f("currency")} className="text-sm text-muted">{t.currency}</label>
            <select id={f("currency")} value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="rounded-full border border-border bg-surface px-4 py-2 text-sm" dir="ltr">
              {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </fieldset>
      </div>

      {/* Result + lead */}
      <aside className="lg:col-span-5">
        <div className="space-y-6 lg:sticky lg:top-28">
          <div className="rounded-2xl bg-navy p-8 text-white md:p-10" role="status" aria-live="polite">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">{t.result.title}</p>
            <p dir="ltr" className="mt-4 text-4xl font-medium leading-tight tracking-[-0.03em] md:text-5xl rtl:text-end">{rangeText}</p>
            {est.high === null && <p className="mt-2 text-sm text-white/70">{t.result.andUp}</p>}
            <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.3em] text-white/70">{t.result.weeks}</p>
            <p className="mt-1 text-2xl font-medium">
              <span dir="ltr">{weeksText}</span> {t.result.weeksUnit}
              {w1 === null && <span className="text-base text-white/70"> {t.result.andUp}</span>}
            </p>
            <p className="mt-8 text-sm leading-relaxed text-white/75">{t.result.disclaimer}</p>
            <p className="mt-6 text-xs text-white/60">
              {t.result.summary}: {t.types[type].title} · {t.sizes[size]} · {t.market[market]}
              {features.length ? ` · ${features.map((x) => t.features[x]).join("، ")}` : ""}
            </p>
          </div>

          <form onSubmit={submit} className="rounded-2xl border border-border bg-surface p-8 md:p-10">
            {TURNSTILE_SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />}
            <h2 className="text-2xl font-medium tracking-[-0.02em]">{t.lead.title}</h2>
            <p className="mt-2 text-sm text-muted">{t.lead.text}</p>
            <div className="mt-6 grid gap-2">
              <label htmlFor={f("name")} className="sr-only">{t.lead.name}</label>
              <input id={f("name")} name="name" required maxLength={150} placeholder={t.lead.name} autoComplete="name" className={inputCls} />
              <label htmlFor={f("email")} className="sr-only">{t.lead.email}</label>
              <input id={f("email")} name="email" type="email" placeholder={t.lead.email} autoComplete="email" className={inputCls} />
              <label htmlFor={f("phone")} className="sr-only">{t.lead.phone}</label>
              <input id={f("phone")} name="phone" type="tel" dir="ltr" maxLength={40} placeholder={t.lead.phone} autoComplete="tel" className={`${inputCls} rtl:text-right`} />
              <label htmlFor={f("message")} className="sr-only">{t.lead.message}</label>
              <textarea id={f("message")} name="message" rows={3} maxLength={1000} placeholder={t.lead.message} className={`${inputCls} resize-none`} />
            </div>
            {/* Honeypot: hidden from people, filled in by bots. The API rejects submissions that include it. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
            <p className="mt-3 text-xs text-muted">{t.lead.hint}</p>
            <p className="mt-2 text-xs text-muted">
              {privacy.note}{" "}
              <Link href={privacyHref} className="text-primary underline underline-offset-4">{privacy.link}</Link>.
            </p>
            {TURNSTILE_SITE_KEY && <div className="cf-turnstile mt-4" data-sitekey={TURNSTILE_SITE_KEY} />}
            <button
              type="submit"
              data-cta="calculator_submit"
              disabled={status.state === "sending"}
              className="group mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-foreground px-8 py-5 text-xs font-bold tracking-widest text-white transition-colors hover:bg-primary disabled:opacity-60"
            >
              {status.state === "sending" ? t.lead.sending : t.lead.submit}
              <ArrowUpRight size={18} aria-hidden className="rtl:-scale-x-100" />
            </button>
            <p role="alert" className="mt-3 text-sm text-red-700 empty:hidden">{status.state === "error" ? status.message : ""}</p>
          </form>
        </div>
      </aside>
    </div>
  );
}

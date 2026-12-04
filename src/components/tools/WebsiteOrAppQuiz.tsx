"use client";

import Link from "next/link";
import { useState } from "react";
import { recommend, SCORES } from "@/lib/tools/quiz";
import { estimate, formatMoney, type Currency } from "@/lib/tools/pricing";
import { track } from "@/lib/analytics";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type T = Dictionary["tools"]["quiz"];

const STARTING_TYPE = { website: "website", app: "app", software: "software" } as const;

export default function WebsiteOrAppQuiz({ t, locale, currency }: { t: T; locale: Locale; currency: Currency }) {
  const total = t.questions.length;
  const [answers, setAnswers] = useState<(number | undefined)[]>(Array(total).fill(undefined));
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const done = step >= total;
  const p = (path: string) => (locale === "ar" ? `/ar${path}` : path);

  const choose = (option: number) => {
    if (!started) {
      setStarted(true);
      track("tool_start", { tool: "website_or_app_quiz" });
    }
    const next = [...answers];
    next[step] = option;
    setAnswers(next);
    const nextStep = step + 1;
    setStep(nextStep);
    if (nextStep >= total) track("tool_complete", { tool: "website_or_app_quiz", result: recommend(next) });
  };

  if (done) {
    const key = recommend(answers);
    const r = t.result[key];
    const range = estimate(STARTING_TYPE[key], "small", [], "other");
    return (
      <div className="rounded-2xl bg-navy p-8 text-white md:p-14" role="status" aria-live="polite">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">{t.result.title}</p>
        <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] md:text-6xl">{r.name}</h2>
        <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.3em] text-white/70">{t.result.why}</p>
        <ul className="mt-4 space-y-3 text-lg text-white/90">
          {r.why.map((w) => (
            <li key={w} className="flex gap-3"><span aria-hidden className="text-accent">✓</span>{w}</li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-white/70">
          {t.result.startFrom}: <span dir="ltr" className="font-medium text-white">{formatMoney(range.low, currency, locale)}</span>
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={p("/tools/project-cost-calculator")} data-cta="quiz_to_calculator" className="rounded-full bg-brand-gradient-strong px-8 py-4 text-xs font-bold tracking-widest text-white">{t.result.calc}</Link>
          <Link href={p("/contact")} data-cta="quiz_to_contact" className="rounded-full border border-white/30 px-8 py-4 text-xs font-bold tracking-widest text-white transition-colors hover:border-accent hover:text-accent">{t.result.contact}</Link>
          <Link href={p(r.service)} className="self-center text-sm text-accent underline underline-offset-4">{r.serviceLabel}</Link>
        </div>
        <button type="button" onClick={() => { setAnswers(Array(total).fill(undefined)); setStep(0); }} className="mt-10 text-sm text-white/70 underline underline-offset-4 hover:text-white">
          {t.restart}
        </button>
      </div>
    );
  }

  const q = t.questions[step];
  const options = SCORES[step].length;
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 md:p-12">
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-muted" aria-live="polite">
        {t.progress.replace("{n}", String(step + 1)).replace("{total}", String(total))}
      </p>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-secondary" aria-hidden>
        <div className="h-full rounded-full bg-brand-gradient-strong transition-all duration-500" style={{ width: `${(step / total) * 100}%` }} />
      </div>
      <fieldset className="mt-10">
        <legend className="text-3xl font-medium leading-tight tracking-[-0.02em] md:text-4xl">{q.q}</legend>
        <div className="mt-8 grid gap-3">
          {q.options.slice(0, options).map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => choose(i)}
              className="rounded-xl border border-border bg-background px-6 py-5 text-start text-lg transition-colors hover:border-primary hover:bg-secondary focus-visible:border-primary"
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      {step > 0 && (
        <button type="button" onClick={() => setStep(step - 1)} className="mt-8 text-sm text-muted underline underline-offset-4 hover:text-primary">
          {t.back}
        </button>
      )}
    </div>
  );
}

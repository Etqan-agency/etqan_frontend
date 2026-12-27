"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import DotField, { type FieldMode } from "./DotField";
import FloatCards, { type CardDef } from "./FloatCards";
import { HoldButton, Range, Segmented, Stepper, Switch } from "./Widgets";
import { useMotionPaused } from "../intro/motion";
import { setTheme, useTheme } from "@/lib/theme";
import type { Dictionary } from "@/i18n";
import "./peak.css";

const MODES: FieldMode[] = ["Dots", "Lines", "Mesh"];

/**
 * Interactive hero: a reactive dot field plus draggable control cards that actually drive it
 * (theme, field style, strength, density, pulse, gravity). The page's fixed navbar sits on top of it.
 */
export default function PeakHero({
  subtitle, projectsHref, whatsapp, t, p,
}: { subtitle: string; projectsHref: string; whatsapp: string; t: Dictionary["hero"]; p: Dictionary["peak"] }) {
  const light = useTheme() === "light"; // site-wide theme (dark by default)
  // Gravity switch: blue (on) = cards float, grey (off) = gravity pulls them down
  const [floating, setFloating] = useState(true);
  const [mode, setMode] = useState<FieldMode>("Dots");
  const [range, setRange] = useState(60);
  const [step, setStep] = useState(3);
  const paused = useMotionPaused();
  const [reduced, setReduced] = useState(false);
  const lenis = useLenis();
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1439px)");
    const sync = () => setCompact(mq.matches);
    sync(); mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  const goContact = (e: React.MouseEvent) => {
    e.preventDefault();
    if (lenis) lenis.scrollTo("#contact", { offset: -80, duration: 1.6 });
    else document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  // Two side columns that start below the headline, so no card ever covers it or the buttons.
  const wide: CardDef[] = [
    { id: "light", label: p.switchLabel, fx: 0.12, fy: 0.54, children: <Switch label={p.light} checked={light} onChange={(v) => setTheme(v ? "light" : "dark")} /> },
    { id: "seg", label: p.segmented, fx: 0.88, fy: 0.54, children: <Segmented options={MODES.map((m, i) => ({ value: m, label: p.modes[i] }))} value={mode} onChange={setMode} /> },
    { id: "range", label: p.range, fx: 0.15, fy: 0.72, extra: <b className="val">{range}</b>, children: <Range value={range} onChange={setRange} /> },
    { id: "hold", label: p.hold, fx: 0.85, fy: 0.72, children: <HoldButton label={p.holdLabel} doneLabel={p.holdDone} /> },
    { id: "step", label: p.stepper, fx: 0.12, fy: 0.9, children: <Stepper value={step} min={1} max={9} onChange={setStep} /> },
    { id: "grav", label: p.switchLabel, fx: 0.88, fy: 0.9, children: <Switch label={p.gravity} checked={floating} onChange={setFloating} /> },
  ];
  // Small screens: two cards below the copy, so nothing ever covers the headline.
  const compactCards: CardDef[] = [
    { ...wide[0], fx: 0.27, fy: 0.9 },
    { ...wide[5], fx: 0.73, fy: 0.9 },
  ];
  const cards = compact ? compactCards : wide;

  return (
    <section id="top" className="peak">
      <DotField mode={mode} strength={range / 100} spacing={8 + step * 2} light={light} still={paused || reduced} />
      <FloatCards key={compact ? "c" : "w"} cards={cards} gravity={!floating} />

      <div className="copy">
        <h1>
          <span className="thin">{t.h1Line1}</span>{" "}<br />
          <span className="thin">{t.h1Line2} </span><strong>{t.h1Accent}</strong>
        </h1>
        <p className="sub">{subtitle}</p>
        <div className="ctas">
          <a href={`${whatsapp}?text=${encodeURIComponent(t.whatsappText)}`} target="_blank" rel="noreferrer" data-cta="hero_whatsapp" className="pill solid">{t.whatsapp}</a>
          <a href="#contact" onClick={goContact} data-cta="hero_primary" className="pill">{t.cta}</a>
          <Link href={projectsHref} className="pill">{p.seeWork}</Link>
        </div>
        <div className="proof">
          <span className="avatars" aria-hidden>{["E", "T", "Q", "A", "N"].map((l, i) => <i key={l} style={{ ["--h" as string]: i }}>{l}</i>)}</span>
          <span><b>{t.trust[0]}</b></span>
          <span className="sep" />
          <span className="live"><i className="dot" /><b>{p.bookingBold}</b> {p.bookingRest}</span>
        </div>
        <p className="mono">{p.tryIt}</p>
      </div>
    </section>
  );
}

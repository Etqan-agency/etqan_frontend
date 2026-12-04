"use client";

import { useEffect, useRef, useState } from "react";

export function Switch({ label, checked, onChange, flip }: { label: string; checked: boolean; onChange: (v: boolean) => void; flip?: boolean }) {
  return (
    <div className="row">
      <span className="wlabel">{label}</span>
      <button className="switch" role="switch" aria-checked={checked} aria-label={label} data-on={checked} data-flip={flip ? "true" : undefined}
        onClick={() => { onChange(!checked); }}>
        <i />
      </button>
    </div>
  );
}

export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const idx = options.findIndex((o) => o.value === value);
  return (
    <div className="seg" style={{ ["--n" as string]: options.length, ["--i" as string]: idx }}>
      <i />
      {options.map((o) => (
        <button key={o.value} data-active={o.value === value} onClick={() => { onChange(o.value); }}>{o.label}</button>
      ))}
    </div>
  );
}

export function Range({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const track = useRef<HTMLDivElement>(null);
  const set = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    const v = Math.round(Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * 100);
    onChange(v);
  };
  return (
    <div className="range" ref={track}
      onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); set(e.clientX); }}
      onPointerMove={(e) => { if (e.buttons) set(e.clientX); }}>
      <div className="fill" style={{ width: `calc((100% - 28px) * ${value / 100})` }} />
      <div className="knob" style={{ left: `calc(14px + (100% - 28px) * ${value / 100})` }} />
    </div>
  );
}

export function Stepper({ value, min, max, onChange }: { value: number; min: number; max: number; onChange: (v: number) => void }) {
  const go = (d: number) => { const v = Math.max(min, Math.min(max, value + d)); if (v !== value) { onChange(v); } };
  return (
    <div className="stepper">
      <button aria-label="Decrease" onClick={() => go(-1)} disabled={value <= min}>−</button>
      <span key={value} className="num">{value}</span>
      <button aria-label="Increase" onClick={() => go(1)} disabled={value >= max}>+</button>
    </div>
  );
}

export function HoldButton({ label, doneLabel }: { label: string; doneLabel: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  const [p, setP] = useState(0);
  const [done, setDone] = useState(false);
  const raf = useRef(0), start = useRef(0);
  const DUR = 700;
  const stop = () => { cancelAnimationFrame(raf.current); start.current = 0; setP(0); };
  const loop = (t: number) => {
    const v = Math.min(1, (t - start.current) / DUR);
    setP(v);
    if (v >= 1) {
      const r = btn.current!.getBoundingClientRect();
      window.dispatchEvent(new CustomEvent("etqan-pulse", { detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 } })); setDone(true); setTimeout(() => setDone(false), 1200);
      start.current = 0; setP(0); return;
    }
    raf.current = requestAnimationFrame(loop);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <button ref={btn} className="hold" data-done={done}
      onPointerDown={() => { start.current = performance.now(); raf.current = requestAnimationFrame(loop); }}
      onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop}>
      <span className="hfill" style={{ transform: `scaleX(${p})` }} />
      <span className="htext">{done ? doneLabel : label}</span>
    </button>
  );
}

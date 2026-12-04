"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type CardDef = { id: string; label: string; fx: number; fy: number; extra?: ReactNode; className?: string; children: ReactNode };
type S = { x: number; y: number; fx: number; fy: number; vx: number; vy: number; w: number; h: number; drag: boolean; ox: number; oy: number; lx: number; ly: number; ret: boolean };

/** Draggable cards with throw inertia + optional gravity (floor, walls, bounce). */
export default function FloatCards({ cards, gravity }: { cards: CardDef[]; gravity: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef<Record<string, S>>({});
  const grav = useRef(gravity);
  grav.current = gravity;

  useEffect(() => {
    const sg = stage.current!;
    let W = sg.clientWidth, H = Math.min(sg.clientHeight, window.innerHeight), raf = 0, last = performance.now(), prevGrav = grav.current;
    const home = Object.fromEntries(cards.map((c) => [c.id, c]));
    let dead = false;
    const measure = () => {
      W = sg.clientWidth; H = Math.min(sg.clientHeight, window.innerHeight);
      for (const c of cards) {
        const el = els.current[c.id]; if (!el) continue; const s = st.current[c.id] ??= { x: 0, y: 0, fx: c.fx, fy: c.fy, vx: 0, vy: 0, w: 0, h: 0, drag: false, ox: 0, oy: 0, lx: 0, ly: 0, ret: false };
        s.w = el.offsetWidth; s.h = el.offsetHeight; s.x = s.fx * W; s.y = s.fy * H;
      }
    };
    // Place every card before the first paint (hidden until then): no flash of cards stacked at the corner.
    const place = () => {
      for (const c of cards) { const q = st.current[c.id], el = els.current[c.id]; if (!q || !el) continue; el.style.transform = `translate3d(${q.x - q.w / 2}px,${q.y - q.h / 2}px,0)`; }
    };
    measure(); place(); sg.dataset.ready = "1";
    document.fonts?.ready.then(() => { if (!dead && !st.current[cards[0].id]?.drag) { measure(); place(); } });
    window.addEventListener("resize", measure);

    const down = (id: string) => (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button, .range")) return;
      const s = st.current[id], el = els.current[id]!;
      const r = sg.getBoundingClientRect();
      s.drag = true; s.ret = false; s.ox = e.clientX - r.left - s.x; s.oy = e.clientY - r.top - s.y; s.lx = s.x; s.ly = s.y; s.vx = s.vy = 0;
      el.dataset.dragging = "1"; el.setPointerCapture(e.pointerId);
      const mv = (ev: PointerEvent) => { s.x = ev.clientX - r.left - s.ox; s.y = ev.clientY - r.top - s.oy; };
      const up = () => { s.drag = false; el.dataset.dragging = "0"; el.removeEventListener("pointermove", mv); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); };
      el.addEventListener("pointermove", mv); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    };
    const offs = cards.map((c) => { const h = down(c.id); els.current[c.id]?.addEventListener("pointerdown", h); return () => els.current[c.id]?.removeEventListener("pointerdown", h); });

    const frame = (now: number) => {
      if (dead) return;
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (prevGrav && !grav.current) for (const c of cards) st.current[c.id].ret = true; // gravity off → every card floats back home
      if (grav.current) for (const c of cards) st.current[c.id].ret = false;
      prevGrav = grav.current;
      for (const c of cards) {
        const s = st.current[c.id];
        const hw = s.w / 2, hh = s.h / 2, floor = H - hh - 6;
        if (s.drag) {
          s.vx += ((s.x - s.lx) / dt - s.vx) * 0.35; s.vy += ((s.y - s.ly) / dt - s.vy) * 0.35;
          s.lx = s.x; s.ly = s.y;
        } else if (s.ret && !grav.current) {
          const tx = home[c.id].fx * W, ty = home[c.id].fy * H;
          s.vx += ((tx - s.x) * 60 - s.vx * 11) * dt; s.vy += ((ty - s.y) * 60 - s.vy * 11) * dt;
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (Math.hypot(tx - s.x, ty - s.y) < 1 && Math.hypot(s.vx, s.vy) < 8) { s.ret = false; s.vx = s.vy = 0; }
        } else {
          if (grav.current) s.vy += 2400 * dt;
          const damp = Math.exp(-(grav.current ? 0.6 : 3.2) * dt);
          s.vx *= damp; if (!grav.current) s.vy *= damp;
          s.x += s.vx * dt; s.y += s.vy * dt;
          if (s.x < hw) { s.x = hw; s.vx *= -0.5; } else if (s.x > W - hw) { s.x = W - hw; s.vx *= -0.5; }
          if (s.y < hh) { s.y = hh; s.vy *= -0.5; }
          else if (s.y > floor) { s.y = floor; s.vy = Math.abs(s.vy) < 60 ? 0 : -s.vy * 0.45; s.vx *= 0.92; }
        }
      }
      // card-vs-card collisions: boxes push each other apart and swap momentum (a dragged card is immovable)
      const clampAll = () => { for (const c of cards) { const q = st.current[c.id]; q.x = Math.max(q.w / 2, Math.min(W - q.w / 2, q.x)); q.y = Math.max(q.h / 2, Math.min(H - q.h / 2, q.y)); } };
      const pinned = (q: S, axisX: boolean) => axisX ? q.x <= q.w / 2 + 0.5 || q.x >= W - q.w / 2 - 0.5 : q.y <= q.h / 2 + 0.5 || q.y >= H - q.h / 2 - 0.5;
      const gliding = cards.some((c) => st.current[c.id].ret);
      for (let pass = 0; pass < 6 && !gliding; pass++) {
        clampAll();
        for (let i = 0; i < cards.length; i++) for (let j = i + 1; j < cards.length; j++) {
          const a = st.current[cards[i].id], b = st.current[cards[j].id];
          const ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x), oy = (a.h + b.h) / 2 - Math.abs(a.y - b.y);
          if (ox <= 0 || oy <= 0) continue;
          const axisX = ox < oy;
          let wa = a.drag || pinned(a, axisX) ? 0 : 1, wb = b.drag || pinned(b, axisX) ? 0 : 1;
          // both locked (dragged card jammed against a card sitting on a wall): the dragged one backs off instead of overlapping
          if (!wa && !wb) { if (a.drag && !b.drag) wa = 1; else if (b.drag && !a.drag) wb = 1; else continue; }
          const tw = wa + wb;
          const ka = wa / tw, kb = wb / tw, MAXP = 5; // separate gradually: no teleporting
          const oxc = Math.min(ox, MAXP), oyc = Math.min(oy, MAXP);
          if (ox < oy) {
            const dir = a.x < b.x ? -1 : 1;
            a.x += dir * oxc * ka; b.x -= dir * oxc * kb;
            const rel = (a.vx - b.vx) * -dir; // closing speed along x
            if (rel < 0 || a.drag || b.drag) { const imp = Math.abs(rel) * 0.6; a.vx += dir * imp * ka * 1.2; b.vx -= dir * imp * kb * 1.2; if (a.drag) b.vx -= dir * 80; if (b.drag) a.vx += dir * 80; }
          } else {
            // vertical contact: the upper card rests ON the lower one (no both-move seesaw, no bobbing)
            const up = a.y < b.y ? a : b, lo = up === a ? b : a;
            const wu = up === a ? wa : wb, wl = up === a ? wb : wa;
            if (grav.current && wu > 0) up.y -= oy;
            else { const t2 = wu + wl; up.y -= oyc * wu / t2; lo.y += oyc * wl / t2; }
            if (up.vy > lo.vy) up.vy = up.vy - lo.vy < 140 ? lo.vy : lo.vy - (up.vy - lo.vy) * 0.25;
          }
        }
      }
      for (const c of cards) {
        const s = st.current[c.id], el = els.current[c.id];
        if (!s || !el) continue;
        const hw = s.w / 2, hh = s.h / 2;
        s.x = Math.max(hw, Math.min(W - hw, s.x)); s.y = Math.max(hh, Math.min(H - hh, s.y));
        s.fx = s.x / W; s.fy = s.y / H;
        const tilt = Math.max(-8, Math.min(8, s.vx * 0.012));
        el.style.transform = `translate3d(${s.x - hw}px,${s.y - hh}px,0) rotate(${tilt}deg) scale(${s.drag ? 1.05 : 1})`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { dead = true; cancelAnimationFrame(raf); window.removeEventListener("resize", measure); offs.forEach((f) => f()); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="stage" ref={stage}>
      {cards.map((c) => (
        <div key={c.id} data-card className={`card ${c.className ?? ""}`} ref={(el) => { els.current[c.id] = el; }}>
          <div className="chead"><span>{c.label}</span>{c.extra}<svg className="grip" width="14" height="10" viewBox="0 0 14 10" aria-hidden><g fill="currentColor">{[1.5, 7, 12.5].flatMap((x) => [2, 8].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.1" />))}</g></svg></div>
          {c.children}
        </div>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

export type FieldMode = "Dots" | "Lines" | "Mesh";
export type FieldProps = { mode: FieldMode; strength: number; spacing: number; light: boolean; still: boolean };

type Ripple = { x: number; y: number; t0: number };
const ACCENT = [77, 193, 227];

export default function DotField(props: FieldProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const p = useRef(props);
  p.current = props;
  const kick = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current!;
    const c = canvas.getContext("2d")!;
    let W = 0, H = 0, dpr = 1, raf = 0;
    const mouse = { x: -9999, y: -9999, sx: -9999, sy: -9999, in: false };
    const ripples: Ripple[] = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      kick.current();
    };
    const move = (e: PointerEvent) => {
      if (!mouse.in) { mouse.sx = e.clientX; mouse.sy = e.clientY; }
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.in = true; kick.current();
    };
    const leave = () => { mouse.in = false; mouse.x = mouse.y = -9999; };
    const pulse = (e: Event) => {
      const d = (e as CustomEvent).detail, r = canvas.getBoundingClientRect();
      ripples.push({ x: d.x - r.left, y: d.y - r.top, t0: performance.now() });
      kick.current();
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("etqan-pulse", pulse);

    const smooth = (x: number, y: number, t: number) =>
      0.5 + 0.25 * Math.sin(x * 0.004 + t * 0.0003) + 0.25 * Math.sin(y * 0.005 - x * 0.002 + t * 0.0002);

    let visible = true, running = false;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) kick.current(); });
    io.observe(canvas);
    const start = () => { if (!running && visible) { running = true; raf = requestAnimationFrame(frame); } };
    kick.current = start;

    const frame = (now: number) => {
      running = false;
      if (!visible) return;
      const { mode, strength, spacing, light, still } = p.current;
      const cr = canvas.getBoundingClientRect();
      const m = { x: mouse.x - cr.left, y: mouse.y - cr.top, in: mouse.in && !still };
      const s = mode === "Dots" ? spacing : spacing * 1.9;
      const cols = Math.ceil(W / s) + 2, rows = Math.ceil(H / s) + 2;
      const ox = (W - (cols - 1) * s) / 2, oy = (H - (rows - 1) * s) / 2;
      const n = cols * rows;
      const px = new Float32Array(n), py = new Float32Array(n), bo = new Float32Array(n);

      if (m.in) { if (mouse.sx < -9000) { mouse.sx = m.x; mouse.sy = m.y; } mouse.sx += (m.x - mouse.sx) * 0.18; mouse.sy += (m.y - mouse.sy) * 0.18; } else { mouse.sx = mouse.sy = -9999; }

      const cards = [...document.querySelectorAll<HTMLElement>("[data-card]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { cx: r.left - cr.left + r.width / 2, cy: r.top - cr.top + r.height / 2, hw: r.width / 2, hh: r.height / 2, drag: el.dataset.dragging === "1" };
      });
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 2200) ripples.splice(i, 1);

      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          const gx = ox + i * s, gy = oy + j * s;
          let dx = 0, dy = 0, b = 0;

          if (m.in) {
            const vx = gx - mouse.sx, vy = gy - mouse.sy, d = Math.hypot(vx, vy), R = 130;
            if (d < R && d > 0.01) { const f = (1 - d / R) ** 2; const push = f * strength * 30; dx += (vx / d) * push; dy += (vy / d) * push; b += f; }
          }
          for (const cd of cards) {
            const qx = Math.abs(gx - cd.cx) - cd.hw, qy = Math.abs(gy - cd.cy) - cd.hh;
            const d = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0);
            const R = cd.drag ? 170 : 70;
            if (d < R) {
              const f = (1 - d / R) ** 2;
              let vx = gx - cd.cx, vy = gy - cd.cy; const l = Math.hypot(vx, vy) || 1; vx /= l; vy /= l;
              const push = f * (cd.drag ? 34 : 11) * (0.4 + strength);
              dx += vx * push; dy += vy * push; b += f * (cd.drag ? 1.7 : 0.35);
            }
          }
          for (const r of ripples) {
            const age = (now - r.t0) / 2200, rad = (now - r.t0) * 0.85;
            const vx = gx - r.x, vy = gy - r.y, dist = Math.hypot(vx, vy) || 1, d = Math.abs(dist - rad);
            if (d < 70) { const w = (1 - d / 70) * (1 - age); dx += (vx / dist) * w * 26; dy += (vy / dist) * w * 26; b += w * 1.6; }
          }
          px[k] = gx + dx; py[k] = gy + dy; bo[k] = Math.min(b, 2.2);
        }
      }

      c.clearRect(0, 0, W, H);
      const base = light ? [21, 25, 52] : [255, 255, 255];
      const col = (boost: number, a: number) => {
        const m = Math.min(boost, 1);
        const r = base[0] + (ACCENT[0] - base[0]) * m, g = base[1] + (ACCENT[1] - base[1]) * m, bl = base[2] + (ACCENT[2] - base[2]) * m;
        return `rgba(${r | 0},${g | 0},${bl | 0},${a})`;
      };
      const baseA = light ? 0.3 : 0.24;
      const alphaAt = (k: number) => Math.min(1, baseA * (0.35 + 0.9 * smooth(px[k], py[k], now)) * (1 + bo[k] * 1.6));

      if (mode === "Dots") {
        for (let k = 0; k < n; k++) {
          const r = 1.05 * (1 + bo[k] * 0.9);
          c.fillStyle = col(bo[k], alphaAt(k));
          c.beginPath(); c.arc(px[k], py[k], r, 0, 6.2832); c.fill();
        }
      } else {
        c.lineWidth = 1;
        const seg = (a: number, b: number) => {
          const bb = (bo[a] + bo[b]) / 2;
          c.strokeStyle = col(bb, Math.min(1, alphaAt(a) * 0.7));
          c.beginPath(); c.moveTo(px[a], py[a]); c.lineTo(px[b], py[b]); c.stroke();
        };
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const k = j * cols + i;
          if (i < cols - 1) seg(k, k + 1);
          if (mode === "Mesh" && j < rows - 1) seg(k, k + cols);
        }
        if (mode === "Mesh") for (let k = 0; k < n; k++) {
          c.fillStyle = col(bo[k], alphaAt(k)); c.beginPath(); c.arc(px[k], py[k], 1.2, 0, 6.2832); c.fill();
        }
      }
      // still mode (animations paused / reduced motion): keep drawing only while something is moving
      if (!still || ripples.length || cards.some((c) => c.drag)) start();
    };
    start();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("etqan-pulse", pulse);
    };
  }, []);

  useEffect(() => kick.current(), [props.mode, props.spacing, props.light, props.still, props.strength]);
  return <canvas ref={ref} className="field" aria-hidden />;
}

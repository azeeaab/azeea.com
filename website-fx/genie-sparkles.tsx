import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { GENIE_FX_URL } from "@/lib/site-links";

/**
 * Genie sparkles. Genie computes the magic: a living flow field that steers every sparkle, and the
 * choreography of each click burst and page swirl (shared by all visitors). This page only draws it.
 * When Genie cannot be reached, the page computes a stand-in field itself so nothing breaks.
 */
type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; hue: number; orbit?: { cx: number; cy: number; r: number; a: number; w: number; dr: number } };
type Ev = { k: string; x: number; y: number; s: number; p: number[][] };

let FW = 32, FH = 18;

export default function GenieSparkles() {
  const ref = useRef<HTMLCanvasElement>(null);
  const fire = useRef<(k: "burst" | "swirl", x: number, y: number) => void>(() => {});
  const { pathname } = useLocation();

  useEffect(() => {
    const c = ref.current!;
    const g = c.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, alive = true;
    const ps: P[] = [];
    const seen = new Set<number>();
    // the field: Genie's when connected, a local stand-in otherwise
    let field = new Float32Array(FW * FH * 2), target = new Float32Array(FW * FH * 2), live = false, lastFrame = 0;

    const resize = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
    resize();
    const gold = (b: boolean) => (b ? 44 + Math.random() * 10 : 184 + Math.random() * 10);
    const add = (p: Partial<P> & { x: number; y: number }) => ps.length < 1000 && ps.push({ vx: 0, vy: 0, life: 0, max: 60, size: 1.5, hue: gold(Math.random() < 0.25), ...p });

    const localField = (t: number) => {
      for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) {
        const x = i / (FW - 1), y = j / (FH - 1), k = (j * FW + i) * 2;
        field[k] = Math.cos(y * 9 + t * 0.12) * 0.6 + Math.sin((x + y) * 6 - t * 0.08) * 0.4;
        field[k + 1] = -Math.sin(x * 8 - t * 0.1) * 0.6 - 0.3;
      }
    };
    const sample = (x: number, y: number) => {
      const fx = Math.min(FW - 1.001, Math.max(0, (x / W) * (FW - 1))), fy = Math.min(FH - 1.001, Math.max(0, (y / H) * (FH - 1)));
      const i = fx | 0, j = fy | 0, u = fx - i, v = fy - j, at = (a: number, b: number, o: number) => field[(b * FW + a) * 2 + o];
      const lerp = (o: number) => (at(i, j, o) * (1 - u) + at(i + 1, j, o) * u) * (1 - v) + (at(i, j + 1, o) * (1 - u) + at(i + 1, j + 1, o) * u) * v;
      return [lerp(0), lerp(1)];
    };

    // Genie's choreography → sparkles
    const play = (e: Ev) => {
      if (seen.has(e.s)) return; seen.add(e.s); if (seen.size > 200) seen.clear();
      const cx = e.x * W, cy = e.y * H;
      if (e.k === "swirl") for (const [a, w, dr, size, gd] of e.p) add({ x: cx, y: cy, max: 90, size, hue: gold(!!gd), orbit: { cx, cy, r: 12, a, w, dr } });
      else for (const [a, s, size, gd] of e.p) add({ x: cx, y: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1, max: 55, size, hue: gold(!!gd) });
    };
    const localPlay = (k: string, x: number, y: number) => {
      const p: number[][] = [];
      if (k === "swirl") for (let i = 0; i < 160; i++) p.push([Math.random() * 6.28, 0.08 + Math.random() * 0.08, 4 + Math.random() * 7, 0.8 + Math.random() * 2.2, Math.random() < 0.25 ? 1 : 0]);
      else for (let i = 0; i < 36; i++) p.push([Math.random() * 6.28, 1 + Math.random() * 4, 1 + Math.random() * 2.2, Math.random() < 0.25 ? 1 : 0]);
      play({ k, x, y, s: Math.random() * 1e9, p });
    };
    fire.current = (k, x, y) => {
      if (live) fetch(GENIE_FX_URL + "/api/pub/fx/event", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k, x, y }) }).catch(() => localPlay(k, x, y));
      else localPlay(k, x, y);
    };

    // connect to Genie and keep reading its frames
    const connect = async () => {
      while (alive) {
        try {
          const r = await fetch(GENIE_FX_URL + "/api/pub/fx/stream", { cache: "no-store" });
          if (!r.ok || !r.body) throw new Error("no stream");
          const rd = r.body.getReader(); const dec = new TextDecoder(); let buf = "";
          for (;;) {
            const { value, done } = await rd.read(); if (done || !alive) break;
            buf += dec.decode(value, { stream: true });
            let nl: number;
            while ((nl = buf.indexOf("\n")) >= 0) {
              const line = buf.slice(0, nl); buf = buf.slice(nl + 1);
              if (!line) continue;
              const f = JSON.parse(line);
              if (f.f) {
                if (f.w !== FW || f.h !== FH) { FW = f.w; FH = f.h; field = new Float32Array(FW * FH * 2); }
                const raw = atob(f.f); const next = new Float32Array(FW * FH * 2);
                for (let i = 0; i < next.length; i++) { const b = raw.charCodeAt(i); next[i] = (b > 127 ? b - 256 : b) / 127; }
                target = next; live = true; lastFrame = performance.now();
              }
              for (const e of (f.e || []) as Ev[]) play(e);
              document.documentElement.dataset.genie = "live";
            }
          }
        } catch { /* Genie not reachable: keep the local stand-in */ }
        live = false; document.documentElement.dataset.genie = "local";
        await new Promise((res) => setTimeout(res, 8000));
      }
    };
    if (!reduce) connect();

    // ambient motes
    const ambient = () => add({ x: Math.random() * W, y: H + 8, max: 420 + Math.random() * 300, size: 0.6 + Math.random() * 1.6 });
    for (let i = 0; i < 50; i++) { ambient(); const p = ps[ps.length - 1]; p.y = Math.random() * H; p.life = Math.random() * 300; }

    let last = 0;
    const move = (e: PointerEvent) => { const t = performance.now(); if (t - last < 18) return; last = t; add({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 0.8, vy: 0.3 + Math.random() * 0.5, max: 34, size: 0.8 + Math.random() * 1.4 }); };
    const down = (e: PointerEvent) => fire.current((e.target as HTMLElement)?.closest("a,button") ? "burst" : "burst", e.clientX / W, e.clientY / H);
    addEventListener("resize", resize);
    if (!reduce) { addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", down, { passive: true }); }

    const tick = (now: number) => {
      if (live && now - lastFrame > 3000) live = false;
      if (!live) localField(now / 1000);
      else if (target.length === field.length) for (let i = 0; i < field.length; i++) field[i] += (target[i] - field[i]) * 0.06;
      g.clearRect(0, 0, W, H);
      g.globalCompositeOperation = "lighter";
      if (!reduce && Math.random() < 0.4) ambient();
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i];
        p.life++;
        if (p.orbit) { const o = p.orbit; o.a += o.w; o.r += o.dr; o.dr *= 0.97; p.x = o.cx + Math.cos(o.a) * o.r; p.y = o.cy + Math.sin(o.a) * o.r * 0.6 - p.life * 0.6; }
        else {
          const [fx, fy] = sample(p.x, p.y), steer = p.max > 200 ? 0.9 : 0.35;
          p.x += p.vx + fx * steer; p.y += p.vy + fy * steer;
          p.vx *= 0.95; p.vy *= 0.95;
        }
        const k = p.life / p.max;
        if (k >= 1 || p.y < -20) { ps.splice(i, 1); continue; }
        const a = Math.sin(Math.PI * k) * (0.6 + 0.4 * Math.sin(p.life * 0.4 + i)), r = p.size * 4;
        const grad = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        grad.addColorStop(0, `hsla(${p.hue},100%,88%,${a})`);
        grad.addColorStop(0.35, `hsla(${p.hue},100%,68%,${a * 0.5})`);
        grad.addColorStop(1, `hsla(${p.hue},100%,60%,0)`);
        g.fillStyle = grad; g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.fill();
        if (p.size > 1.8) { g.strokeStyle = `hsla(${p.hue},100%,92%,${a * 0.7})`; g.lineWidth = 0.6; g.beginPath(); g.moveTo(p.x - r * 1.4, p.y); g.lineTo(p.x + r * 1.4, p.y); g.moveTo(p.x, p.y - r * 1.4); g.lineTo(p.x, p.y + r * 1.4); g.stroke(); }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); removeEventListener("pointerdown", down); };
  }, []);

  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } fire.current("swirl", 0.5, 0.5); }, [pathname]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] h-full w-full" />;
}

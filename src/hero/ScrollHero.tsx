import { useEffect, useRef, useState } from "react";
import { FrameStore, loadManifest } from "./FrameStore";

/** Height of the pinned scroll track, in viewport heights. */
const TRACK_VH = 500;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Starter scroll-scrubbed hero: a sticky stage whose canvas plays the WebP
 * frames as you scroll, with eased progress and a --p CSS variable for text.
 * Build effects on top of this (a WebGL pass, chapters, type) like in Kohra / bloom.
 */
export function ScrollHero() {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "empty" | "ready">("loading");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let cancelled = false, raf = 0, store: FrameStore | null = null;
    const track = trackRef.current!, stage = stageRef.current!, canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const small = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      canvas.width = Math.round(stage.clientWidth * dpr);
      canvas.height = Math.round(stage.clientHeight * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    loadManifest().then((m) => {
      if (cancelled) return;
      if (!m) return setState("empty");
      store = new FrameStore(m.count, small ? "mobile" : "desktop", (n, total) => {
        setPct(Math.round((n / total) * 100));
        if (n >= Math.ceil(total / 8)) setState("ready");
      });
      store.load();

      let current = 0, last = performance.now();
      const tick = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const r = track.getBoundingClientRect();
        const target = clamp(-r.top / Math.max(1, track.offsetHeight - window.innerHeight));
        current += (target - current) * (1 - Math.exp(-dt * (reduced ? 30 : 6)));
        stage.style.setProperty("--p", current.toFixed(4));

        const f = store!.get(current * (m.count - 1));
        if (f && r.bottom > 0 && r.top < window.innerHeight) {
          const W = canvas.width, H = canvas.height;
          const s = Math.max(W / f.width, H / f.height);
          ctx.drawImage(f, (W - f.width * s) / 2, (H - f.height * s) / 2, f.width * s, f.height * s);
        }
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      store?.dispose();
    };
  }, []);

  return (
    <section ref={trackRef} className="hero" style={{ height: state === "empty" ? "100vh" : `${TRACK_VH}vh` }}>
      <div ref={stageRef} className="hero__stage">
        <canvas ref={canvasRef} className="hero__film" aria-hidden="true" />

        <div className="hero__title">
          <p className="label">Series 01 — a scroll film</p>
          <h1>
            VIEW<em>.</em>
          </h1>
        </div>

        {state === "empty" && (
          <div className="hero__empty">
            <p className="label">No frames yet</p>
            <p>
              Put a video in <code>source/</code> and run <code>npm run frames</code>.
            </p>
          </div>
        )}
        {state === "loading" && <div className="hero__loading label">Loading {pct}%</div>}
        <div className="hero__bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}

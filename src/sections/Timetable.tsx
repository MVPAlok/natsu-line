import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type RefObject } from "react";
import { StationSign } from "../components/StationSign";
import { frameUrl, loadManifest } from "../hero/FrameStore";
import { BEATS, CHAPTERS, FILM_SECONDS, clockAt, timeAt } from "../hero/config";

const NOTES = [
  "Your first scroll rings the wind chime.",
  "夏 is keyed into the sky, behind the clouds.",
  "Four light changes, measured to the frame.",
  "The train blurs as fast as you scroll.",
  "Words painted on the road, read nearest-first.",
  "Golden light leaks, and the line runs on.",
];

const KATA = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン";
const LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** Where on the page the hero shows film time t. */
export function heroScrollFor(t: number) {
  const hero = document.querySelector<HTMLElement>(".natsu");
  if (!hero) return 0;
  let lo = 0, hi = 1;
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2;
    if (timeAt(mid) < t) lo = mid; else hi = mid;
  }
  return hero.offsetTop + hi * (hero.offsetHeight - window.innerHeight);
}

/** Split-flap: every [data-flap] cell spins through characters, then settles, left to right. */
function useFlap(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const cells = [...root.querySelectorAll<HTMLElement>("[data-flap]")];
    const finals = cells.map((c) => c.textContent ?? "");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver((list) => {
      if (!list.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        let busy = false;
        cells.forEach((c, i) => {
          const fin = finals[i];
          const start = t0 + Number(c.dataset.flap) * 90;
          const done = Math.floor((now - start) / 38); // characters settled so far
          if (done >= fin.length) {
            if (c.textContent !== fin) c.textContent = fin;
            return;
          }
          busy = true;
          let out = "";
          for (let k = 0; k < fin.length; k++) {
            const ch = fin[k];
            if (k < done || ch === " ") out += ch;
            else {
              const pool = /[぀-ヿ一-鿿]/.test(ch) ? KATA : LATIN;
              out += pool[(Math.random() * pool.length) | 0];
            }
          }
          c.textContent = out;
        });
        if (busy) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.35 });
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      cells.forEach((c, i) => (c.textContent = finals[i]));
    };
  }, [ref]);
}

/** 時刻表 — how it was made, as a departure board. Hover a row to see that moment; click to ride it. */
export function Timetable() {
  const boardRef = useRef<HTMLOListElement>(null);
  const prevRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [active, setActive] = useState(-1);
  const [count, setCount] = useState(363);
  useFlap(boardRef);

  useEffect(() => {
    loadManifest().then((m) => m && setCount(m.count));
  }, []);

  // the preview window plays the hovered beat on a loop
  useEffect(() => {
    if (active < 0) return;
    const t0 = CHAPTERS[active].t, t1 = CHAPTERS[active + 1]?.t ?? BEATS[BEATS.length - 1][1];
    const a = Math.round((t0 / FILM_SECONDS) * (count - 1)), b = Math.round((t1 / FILM_SECONDS) * (count - 1));
    let i = a;
    const id = window.setInterval(() => {
      i = i + 3 > b ? a : i + 3;
      if (imgRef.current) imgRef.current.src = frameUrl(i, "mobile");
    }, 90);
    if (imgRef.current) imgRef.current.src = frameUrl(a, "mobile");
    return () => clearInterval(id);
  }, [active, count]);

  const move = (e: RPointerEvent) => {
    const el = prevRef.current;
    if (!el) return;
    el.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  };

  return (
    <section id="timetable" className="tt">
      <StationSign id="timetable" />
      <div className="tt__intro">
        <p className="tt__lede">How it was made, in six departures.</p>
        <p className="tt__hint">Hover a train to see it. Click to ride it again.</p>
      </div>

      <div className="tt__head" aria-hidden="true">
        <span><b lang="ja">時刻</b> Time</span>
        <span><b lang="ja">行先</b> Destination</span>
        <span><b lang="ja">番線</b> Track</span>
        <span><b lang="ja">備考</b> Notes</span>
      </div>
      <ol ref={boardRef} className="tt__board" onPointerMove={move} onPointerLeave={() => setActive(-1)}>
        {CHAPTERS.map((c, i) => (
          <li key={i}>
            <button
              className={`tt__row ${active === i ? "is-on" : ""}`}
              onPointerEnter={(e) => { setActive(i); move(e); }}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
              onClick={() => window.scrollTo({ top: heroScrollFor(c.t + 0.4), behavior: "smooth" })}
              aria-label={`${c.name}: ${NOTES[i]} Ride this moment again.`}
            >
              <span className="tt__time" data-flap={i}>{clockAt(c.t).time}</span>
              <span className="tt__dest">
                <span className="tt__jp" lang="ja" data-flap={i}>{c.jp}</span>
                <span className="tt__en" data-flap={i}>{c.name.toUpperCase()}</span>
              </span>
              <span className="tt__track" data-flap={i}>{i + 1}</span>
              <span className="tt__note">{NOTES[i]}</span>
              <span className="tt__ride" aria-hidden="true">Ride ↑</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="tt__spec">
        363 frames of WebP · one WebGL pass · no animation libraries · sound made in the browser
      </p>

      <div ref={prevRef} className={`tt__preview ${active >= 0 ? "is-on" : ""}`} aria-hidden="true">
        <div>
          <img ref={imgRef} alt="" />
          <span>{active >= 0 ? `${CHAPTERS[active].jp} ${CHAPTERS[active].name}` : ""}</span>
        </div>
      </div>
    </section>
  );
}

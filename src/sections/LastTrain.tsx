import { useRef } from "react";
import { StationSign } from "../components/StationSign";
import { sound } from "../hero/sound";
import { useScrollVar } from "../lib/scroll";

const CREDITS: [string, string, string][] = [
  ["制作", "Design & code", "Alok Yadav"],
  ["映像", "Film", "Three generated scenes, joined and graded"],
  ["書体", "Type", "Zen Kaku Gothic New · Shippori Mincho B1 · Geist Mono"],
  ["音", "Sound", "Made live in your browser — no audio files"],
  ["技術", "Built with", "React · WebGL2 · Web Audio"],
];

/** 終電 — the last train of the night goes by, carrying the credits. */
export function LastTrain() {
  const ref = useRef<HTMLElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  useScrollVar(ref, "pass", (p) => sound.rumble(Math.max(0, 1 - Math.abs(p - 0.42) / 0.22)));
  useScrollVar(trainRef, "pass");
  return (
    <section ref={ref} id="shuden" className="lt">
      <StationSign id="shuden" />
      <div className="lt__say">
        <p className="lt__jp" lang="ja">本日の最終電車です。</p>
        <p className="lt__en">This is the last train tonight.</p>
      </div>

      <div ref={trainRef} className="lt__train" aria-hidden="true">
        {/* horizontal-only blur: the windows smear into light, like a train seen from the platform */}
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id="lt-motion" x="-20%" y="-50%" width="140%" height="200%">
            <feGaussianBlur stdDeviation="18 1" />
            <feComponentTransfer><feFuncA type="linear" slope="1.3" /></feComponentTransfer>
          </filter>
        </svg>
        <div className="lt__cars" />
      </div>

      <dl className="lt__credits">
        {CREDITS.map(([jp, en, v]) => (
          <div key={en}>
            <dt><span lang="ja">{jp}</span> {en}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="lt__contact">
        Alok Yadav — product designer &amp; full-stack developer.{" "}
        <a href="https://github.com/MVPAlok" target="_blank" rel="noreferrer">github.com/MVPAlok ↗</a>
      </p>
    </section>
  );
}

import { useRef } from "react";
import { cssVars, useScrollVar } from "../lib/scroll";

const LINES: [string, string][] = [
  ["風鈴が鳴って、", "A wind chime rings."],
  ["空がひらけて、", "The sky opens up."],
  ["信号が変わって、", "The light changes."],
  ["電車が通りすぎて、", "A train goes by."],
  ["自転車は、道を走る。", "A bicycle takes the long road."],
  ["夏の午後は、夕方になる。", "And a summer afternoon turns into evening."],
];

/** 夕方 — the story of the film, one line per scroll, while the sun goes down behind it. */
export function Dusk() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, "pin");
  return (
    <section ref={ref} id="dusk" className="dusk" aria-label="Dusk — the story">
      <div className="dusk__stage">
        <span className="dusk__sun" aria-hidden="true" />
        <div className="dusk__en">
          {LINES.map(([, en], i) => (
            <p key={i} style={cssVars({ "--i": i })}>{en}</p>
          ))}
        </div>
        <div className="dusk__jp" lang="ja" aria-hidden="true">
          {LINES.map(([jp], i) => (
            <p key={i} style={cssVars({ "--i": i })}>{jp}</p>
          ))}
        </div>
        <div className="dusk__about">
          <p className="dusk__meta">A short film · 30 seconds · 6 moments</p>
          <p className="dusk__lede">
            <b>natsu</b> is a film about the most ordinary afternoon — told one scroll at a time, so it moves only as fast as you do.
          </p>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";
import { StationSign } from "../components/StationSign";
import { frameUrl, loadManifest } from "../hero/FrameStore";
import { FILM_SECONDS, clockAt } from "../hero/config";
import { cssVars } from "../lib/scroll";

const GREETING = "暑中お見舞い申し上げます";
const DATE = "令和八年　盛夏"; // Reiwa 8 (2026), midsummer — how these cards are signed
const MINCHO = `"Shippori Mincho B1", "Noto Serif CJK JP", "Yu Mincho", serif`;
const MONO = `"Geist Mono", ui-monospace, monospace`;
const THUMBS = 28;

/** Draws the card at print size, for the download. */
async function renderCard(img: HTMLImageElement, time: string) {
  const W = 1776, H = 1200;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  await document.fonts?.load(`700 64px "Shippori Mincho B1"`, GREETING + DATE).catch(() => {});
  x.fillStyle = "#fbf6ec";
  x.fillRect(0, 0, W, H);

  // the photo, cover-cropped
  const px = W * 0.05, py = H * 0.07, pw = W * 0.66, ph = H * 0.8;
  const s = Math.max(pw / img.naturalWidth, ph / img.naturalHeight);
  const sw = pw / s, sh = ph / s;
  x.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, px, py, pw, ph);

  // vertical greeting, then the date
  const col = (text: string, cx: number, top: number, size: number, color: string) => {
    x.font = `700 ${size}px ${MINCHO}`;
    x.fillStyle = color;
    x.textAlign = "center";
    x.textBaseline = "middle";
    [...text].forEach((ch, i) => {
      if (ch === "　") return;
      x.save();
      x.translate(cx, top + i * size * 1.08);
      if ("、。".includes(ch)) x.translate(size * 0.3, -size * 0.3);
      x.fillText(ch, 0, 0);
      x.restore();
    });
  };
  col(GREETING, W * 0.865, H * 0.12, 78, "#2a1a14");
  col(DATE, W * 0.775, H * 0.5, 40, "#7a5a4a");

  // caption under the photo
  x.font = `400 26px ${MONO}`;
  x.fillStyle = "#7a5a4a";
  x.textAlign = "left";
  x.textBaseline = "alphabetic";
  x.fillText(`SUMMER GREETINGS FROM ${time} — NATSU`, px, H * 0.94);

  // the postmark
  const sx = px + pw - 40, sy = py + ph - 30, r = 112;
  x.save();
  x.translate(sx, sy);
  x.rotate(-0.18);
  x.strokeStyle = "rgba(196, 48, 32, 0.88)";
  x.fillStyle = "rgba(196, 48, 32, 0.88)";
  x.lineWidth = 7;
  x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.stroke();
  x.lineWidth = 3;
  x.beginPath(); x.arc(0, 0, r - 16, 0, Math.PI * 2); x.stroke();
  x.textAlign = "center"; x.textBaseline = "middle";
  x.font = `800 92px ${MINCHO}`;
  x.fillText("夏", 0, -18);
  x.font = `400 30px ${MONO}`;
  x.fillText(time, 0, 52);
  x.restore();

  return new Promise<Blob | null>((res) => c.toBlob(res, "image/png"));
}

/** 暑中見舞い — pick any moment of the afternoon and send it as a summer greeting card. */
export function Postcards() {
  const [count, setCount] = useState(363);
  const [f, setF] = useState(Math.round((7.8 / FILM_SECONDS) * 362));
  const stripRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadManifest().then((m) => m && setCount(m.count));
  }, []);

  const time = clockAt((f / Math.max(1, count - 1)) * FILM_SECONDS).time;
  const pick = (e: RPointerEvent) => {
    const r = stripRef.current!.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setF(Math.round(k * (count - 1)));
  };
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 3 : e.key === "ArrowLeft" ? -3 : 0;
    if (!d) return;
    e.preventDefault();
    setF((v) => Math.min(count - 1, Math.max(0, v + d)));
  };
  const download = async () => {
    if (!imgRef.current || busy) return;
    setBusy(true);
    try {
      const blob = await renderCard(imgRef.current, time);
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `natsu-summer-card-${time.replace(":", "")}.png`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="cards" className="pc">
      <StationSign id="cards" />
      <div className="pc__grid">
        <figure className="pc__card" aria-label={`Summer greeting card, ${time}`}>
          <img ref={imgRef} className="pc__photo" src={frameUrl(f, "desktop")} alt="" />
          <p className="pc__greet" lang="ja">{GREETING}</p>
          <p className="pc__date" lang="ja">{DATE}</p>
          <p className="pc__cap">Summer greetings from {time} — natsu</p>
          <span className="pc__stamp" aria-hidden="true">
            <b lang="ja">夏</b>
            <span>{time}</span>
          </span>
        </figure>

        <div className="pc__side">
          <p className="pc__lede">
            In the hottest weeks of summer, people in Japan send each other a postcard that asks one thing: <i lang="ja">are you keeping cool?</i>
          </p>
          <p className="pc__how">Pick a moment from the afternoon and send it to someone.</p>
          <button className="pc__dl" onClick={download} disabled={busy}>
            {busy ? "Printing…" : "Download this card"} <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      <div className="pc__film">
        <p className="pc__filmlabel">
          <span>Drag along the film</span>
          <span className="pc__time">{time}</span>
        </p>
        <div
          ref={stripRef}
          className="pc__strip"
          role="slider"
          tabIndex={0}
          aria-label="Moment of the afternoon"
          aria-valuemin={0}
          aria-valuemax={count - 1}
          aria-valuenow={f}
          aria-valuetext={time}
          onKeyDown={key}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pick(e); }}
          onPointerMove={(e) => e.buttons && pick(e)}
          style={cssVars({ "--k": f / Math.max(1, count - 1) })}
        >
          {Array.from({ length: THUMBS }, (_, i) => (
            <img key={i} src={frameUrl(Math.round((i / (THUMBS - 1)) * (count - 1)), "mobile")} alt="" loading="lazy" draggable={false} />
          ))}
          <span className="pc__head" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

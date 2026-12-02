<div align="center">

<img src="docs/02-sky.jpg" alt="natsu — a giant 夏 sits in the summer sky, behind a cumulus cloud" width="100%" />

# 夏 natsu

### One summer day, played by scrolling.

A 30-second Japanese summer film you play by scrolling, followed by a landing page where the clock keeps running —<br/>
into dusk, a fireworks night and the last train, and on to the next morning.

**React 19 · TypeScript · Vite · hand-written WebGL2, Canvas and Web Audio · zero animation libraries**

</div>

<br/>

<p align="center">
  <img src="docs/natsu-scroll.gif" alt="Scrolling through natsu, from the afternoon film to the next morning" width="100%" />
</p>
<p align="center"><sub>The whole page in one scroll · <a href="docs/natsu-scroll.mp4">watch it in HD (MP4)</a></sub></p>

<br/>

## The idea

Most scroll sites move a video forward. **natsu moves time forward.**

The top bar holds a clock. The film plays the afternoon (**12:40 → 18:50**), and when the film ends the clock keeps going down the page:

- through dusk and a fireworks night to the last train;
- with a moon replacing the sun, and the temperature falling from 34° to 22°;
- with the page colour following the real colour of the sky.

The page ends at **05:30 the next morning**, where the first train takes you back to the start. So the last words, *またね — see you tomorrow*, really do arrive at tomorrow.

<p align="center">
  <img src="docs/the-day.png" alt="The page colour across the day: afternoon blue, golden peach, dusk rose, violet, night navy, dawn blue — with each station marked" width="100%" />
</p>

<br/>

## Act I — The afternoon (the film)

The film doesn't play at a fixed speed. A **beat map** lingers on each moment and moves quickly between them, so every scroll *lands* on something: a chime, a light change, a train, a road.

| | |
|:---:|:---:|
| <img src="docs/01-breeze.jpg" alt="Breeze — wind chime with vertical 夏の午後" /> | <img src="docs/02-sky.jpg" alt="Sky — 夏 behind the cloud" /> |
| **01 · 風 Breeze**<br/><sub>Your first scroll <b>rings the wind chime</b>, with a ring of light (and real sound). Move the cursor fast near it and the breeze rings it again.</sub> | **02 · 空 Sky**<br/><sub>A giant <b>夏 sits behind the cloud</b>. The shader tells blue sky from white cloud, so the cumulus drifts in front of the character.</sub> |
| <img src="docs/03-signal.jpg" alt="Signal — 進め Go in green" /> | <img src="docs/04-crossing.jpg" alt="Crossing — カン flashing as the train passes" /> |
| **03 · 信号 Signal**<br/><sub>Each light change <b>floods the frame with its colour</b>: 止まれ → 進め → ゆっくり → 待って. Every change is measured to the exact frame.</sub> | **04 · 踏切 Crossing**<br/><sub><b>カン カン</b> flashes with the bell. The train blurs <b>as fast as you scroll</b>, and a line of text rides along with it.</sub> |
| <img src="docs/05-ride.jpg" alt="Ride — KEEP GOING painted on the road" /> | <img src="docs/06-dusk-sign.jpg" alt="Golden hour — the 夕方 station sign" /> |
| **05 · 道 Ride**<br/><sub><b>KEEP GOING is painted on the road</b>: tall, stretched letters, read nearest-first, like real road markings. Heat shimmer rises off the tarmac.</sub> | **06 · 夕方 Golden hour**<br/><sub>Light leaks, the film settles into peach, and <b>the first station sign of the evening</b> rises into place.</sub> |

<br/>

## Act II — The evening (the page)

Every section is a **station** on an imaginary railway line. Each one opens with a Japanese station sign, and the arrows on its vermilion band take you to the previous and next stations. The page has no buttons, cards or pills; the signs do the navigating.

### 夕方 Dusk — *18:50*
<img src="docs/07-dusk-story.jpg" alt="Dusk — the story in English and vertical Japanese" width="100%" />

The story, one line per scroll, in English and in **vertical Japanese** (縦書き), while a sun sinks behind the text.

### 時刻表 Timetable — *19:30*
<img src="docs/08-timetable.jpg" alt="Timetable — how it was made, as a departure board with a hover preview" width="100%" />

"How it was made" as a **departure board**. The characters flip into place like a split-flap display as it arrives. **Hover a train** to watch that moment of the film. **Click it** and the page scrolls back up to ride that moment again, with the clock rewinding as it goes.

### 暑中見舞い Summer cards — *20:30*
<img src="docs/09-summer-card.jpg" alt="Summer cards — a Japanese summer greeting postcard made from a film frame" width="100%" />

In the hottest weeks of summer, people in Japan send *shochū mimai*: postcards asking "are you keeping cool?" **Drag along the film strip** to pick any of the 363 frames. It becomes a real card, with:
- the vertical greeting 暑中お見舞い申し上げます;
- the date 令和八年 盛夏 ("midsummer, Reiwa 8");
- a red postmark showing the time of the frame you picked.

**Download this card** saves it as a print-size image.

### 花火 Fireworks — *21:00*
<img src="docs/10-fireworks.jpg" alt="Fireworks — the word natsu written in sparks" width="100%" />

A summer festival night, drawn live on a canvas. Scrolling **writes words in the sky** (夏, natsu, the maker's name, またね): each spark flies to its place in a letter, holds, then falls. **Click anywhere** to light your own.

### 終電 Last train — *23:59*
<img src="docs/11-last-train.jpg" alt="Last train — 本日の最終電車です, with the train streaking past as light" width="100%" />

*本日の最終電車です — this is the last train tonight.* The train streaks past as motion-blurred light while you scroll, then come the credits.

### 明日 Tomorrow — *05:30*
<img src="docs/12-tomorrow.jpg" alt="Tomorrow — dawn, またね, and the 明日 station sign" width="100%" />

Dawn. The sun rises, and the **wind chime from the very first scene rings again**. **始発 First train ↑** takes you back to the afternoon, and the day starts over.

<br/>

## On phones

<img src="docs/phones.jpg" alt="natsu on a phone: sky, dusk sign, the story, the summer card, fireworks, tomorrow" width="100%" />

Phones get their own layout, not a squeezed one:
- the film's crop **follows the action** (the chime, open sky for 夏, the traffic light, the boy);
- the Japanese stays vertical;
- the timetable becomes a list;
- you tap to light fireworks.

<br/>

## Sound

Off by default. Turn it on with **Sound** in the top bar. Every sound is **synthesised live in the browser** with Web Audio — no audio files.

| When | What you hear |
|---|---|
| The afternoon | glass wind chime · noon cicadas · the level-crossing bell · a bicycle bell · evening *higurashi* · wind that rises with scroll speed |
| The night | bell crickets (*suzumushi*) · fireworks (a thump that arrives after the light, then crackle) · the rumble of the last train |
| Dawn | the wind chime again |

<br/>

## The design language

**One idea, used everywhere: a Japanese railway line.**

- **Station signs** (駅名標): kana, the station name very large, romaji and English, and the line's band carrying the previous and next stations. The band is the navigation.
- **The natsu line colour:** vermilion `#e0512b`, the colour of hanko seals and torii gates.
- **Departure-board amber:** `#ffb547`, for times, track numbers and anything that "lights up".
- **The sky is the background:** `--day-bg` and `--day-ink` are recalculated every frame from the time of day, so every section restyles itself as the evening darkens. The ink always stays readable.

| Font | Role |
|---|---|
| **Zen Kaku Gothic New** | Signs, headings and English text. Engineered and clear, like signage. |
| **Shippori Mincho B1** | The quiet lines: poetry, the postcard, またね. Often vertical. |
| **Geist Mono** | The clock, the timetable and small labels. |

<br/>

## Under the hood

```
scroll ──► beat map ──► film time ──► WebGL frame + CSS variables      (the film)
   │
   └────► day clock ──► minutes ──► sky colour, ink, sun/moon, station   (the whole page)
```

- **Frames:** the film is 363 WebP frames (1280px for desktop, 720px for phones). They load in passes (every 8th frame first, then the gaps), so you can scrub the whole film almost immediately.
- **One WebGL2 pass** draws every film effect:
  - 夏 keyed into the sky (`blue − max(red, green)`, so cloud and roof hide it);
  - the chime ring and a cursor-following sun flare;
  - the signal wash, and the train smear driven by scroll speed;
  - heat shimmer, speed lines, light leaks and anime-style cut flashes;
  - bloom, grain and a vignette.
- **The beat map** (`BEATS`): scroll progress → film time. Flat stretches are holds; steep stretches move quickly between beats. The cuts, light changes, train position and chime position were all measured from the footage.
- **The day clock** (`src/day.ts`):
  - while the film plays, the film gives the time;
  - after it, each station's section is pinned to its time, and the scroll position is interpolated between them;
  - colour stops through the evening, night and dawn give the sky.
- **Fireworks:** Canvas 2D with additive blending. Each word is drawn on a hidden canvas, sampled into jittered points, and every spark flies to one point.
- **Postcards:** the card is HTML on screen. For the download, it's redrawn on a 1776×1200 canvas: photo, vertical type and postmark.
- **One shared loop** writes each section's progress to a `--sp` CSS variable, so React never re-renders while you scroll.
- **Respects reduced motion**, and falls back to a plain canvas without WebGL2.

<br/>

## Run it

```bash
npm install        # includes the two Japanese fonts
npm run dev        # → http://localhost:5173
npm run build      # production build in dist/
```

The frames are already in `public/frames`. To use a different film, put it at `source/film.mp4` and run `npm run frames` (needs ffmpeg; on Windows use Git Bash).

<br/>

## Project map

```
src/
  App.tsx                    the page, in station order
  stations.ts                stations, their times, the clock
  day.ts                     time of day → sky colour + readable ink
  fonts.ts                   Zen Kaku Gothic New + Shippori Mincho B1 (Fontsource)
  components/
    Hud.tsx                  the top bar: clock, sun/moon, temperature, station, sound
    StationSign.tsx          the station sign
  hero/
    NatsuHero.tsx            the film: the loop, the beats, all on-film text
    config.ts                beat map, measurements, signals, chapters
    shaders.ts               every film effect
    NatsuRenderer.ts         WebGL2 setup
    FrameStore.ts            progressive frame loading
    sound.ts                 the synthesised sound, day and night
  sections/
    Dusk.tsx · Timetable.tsx · Postcards.tsx · Fireworks.tsx · LastTrain.tsx · Tomorrow.tsx
  lib/scroll.ts              shared scroll loop (--sp), reveal-on-enter
  styles.css                 everything visual
public/frames/               363 × WebP, desktop + mobile, manifest.json
source/                      the film, its three scenes, reference frames
docs/                        the images and video in this README
```

<br/>

## Make it yours

| Change | Where |
|---|---|
| Stations: names, times, order | `src/stations.ts` and the order in `src/App.tsx` |
| The colour of the sky through the day | `SKY` in `src/day.ts` |
| Line colour / board amber | `--line` / `--led` in `src/styles.css` |
| Words written in fireworks | `WORDS` in `src/sections/Fireworks.tsx` |
| Credits | `CREDITS` in `src/sections/LastTrain.tsx` |
| Film timing and scroll length | `BEATS`, `TRACK_VH` in `src/hero/config.ts` |
| Signal words and colours | `SIGNALS` in `src/hero/config.ts` |

<br/>

## Credits

**Design & code** — Alok Yadav · [github.com/MVPAlok](https://github.com/MVPAlok)<br/>
**Film** — three generated scenes, joined and graded<br/>
**Type** — Zen Kaku Gothic New, Shippori Mincho B1, Geist Mono (all SIL Open Font License)

> **A note on the footage:** the middle clip carries another creator's watermark (bottom centre) and came from flowwall.ai. Before publishing, get their permission or replace it with footage you generate yourself.

<br/>

<div align="center">
<sub>夏 · natsu — またね。</sub>
</div>
#   n a t s u - l i n e  
 
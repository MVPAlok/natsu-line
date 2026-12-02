/** The natsu line: every section of the page is a station, and the whole page is one day. */
export type Station = {
  id: string;
  kanji: string;
  kana: string;
  romaji: string;
  en: string;
  /** minutes since midnight of day one (past 1440 = the next morning) */
  min: number;
};

export const STATIONS: Station[] = [
  { id: "top", kanji: "午後", kana: "ごご", romaji: "Gogo", en: "Afternoon", min: 760 },
  { id: "dusk", kanji: "夕方", kana: "ゆうがた", romaji: "Yūgata", en: "Dusk", min: 1130 },
  { id: "timetable", kanji: "時刻表", kana: "じこくひょう", romaji: "Jikokuhyō", en: "Timetable", min: 1170 },
  { id: "cards", kanji: "暑中見舞い", kana: "しょちゅうみまい", romaji: "Shochū mimai", en: "Summer cards", min: 1230 },
  { id: "hanabi", kanji: "花火", kana: "はなび", romaji: "Hanabi", en: "Fireworks", min: 1260 },
  { id: "shuden", kanji: "終電", kana: "しゅうでん", romaji: "Shūden", en: "Last train", min: 1439 },
  { id: "ashita", kanji: "明日", kana: "あした", romaji: "Ashita", en: "Tomorrow", min: 1740 },
];

export const DAY_END = 1770; // 05:30, the first train

export const stationById = (id: string) => STATIONS.find((s) => s.id === id)!;

export function fmtClock(min: number) {
  const m = Math.round(min) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

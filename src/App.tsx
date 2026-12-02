import { Hud } from "./components/Hud";
import { NatsuHero } from "./hero/NatsuHero";
import { Dusk } from "./sections/Dusk";
import { Fireworks } from "./sections/Fireworks";
import { LastTrain } from "./sections/LastTrain";
import { Postcards } from "./sections/Postcards";
import { Timetable } from "./sections/Timetable";
import { Tomorrow } from "./sections/Tomorrow";
import { useReveal } from "./lib/scroll";

/** One day on the natsu line: the afternoon (the film), then dusk, night, and the next morning. */
export default function App() {
  useReveal();
  return (
    <>
      <Hud />
      <main id="top">
        <NatsuHero />
        <Dusk />
        <Timetable />
        <Postcards />
        <Fireworks />
        <LastTrain />
        <Tomorrow />
      </main>
    </>
  );
}

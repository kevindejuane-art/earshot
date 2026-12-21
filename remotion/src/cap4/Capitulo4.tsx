import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { s2f } from "../anim";
import { C } from "../theme";
import { Scene1, Scene2, Scene3, Scene4, Scene5 } from "./Scenes";
import { EXCUSES, GRID_DAYS, OPTIONS, RISER_AT, S, T, gridAt } from "./timing";

type Sfx = { at: number; file: string; volume: number };

/** Ticks da grade: um a cada linha completa (6 dias), para não virar metralhadora sobre a voz. */
const gridTicks = Array.from({ length: GRID_DAYS }, (_, i) => i)
  .filter((i) => i === 0 || i % 6 === 5)
  .map((i) => ({ at: gridAt(i), file: "tick.wav", volume: 0.18 }));

/** Design de som: sempre entre 0.12 e 0.22 para nunca competir com a voz. */
const SFX: Sfx[] = [
  // whoosh nas trocas de fundo
  ...[S.challenge, S.commit, S.climax, S.outro].map((at) => ({ at: at - 0.12, file: "whoosh.wav", volume: 0.18 })),
  // riscos das desculpas (bem sutis)
  ...EXCUSES.map((e) => ({ at: e.strike, file: "tick.wav", volume: 0.13 })),
  // grade dos 30 dias e as 3 opções
  ...gridTicks,
  ...OPTIONS.map((o) => ({ at: o.t, file: "tick.wav", volume: 0.2 })),
  { at: T.words, file: "tick.wav", volume: 0.16 },
  // riser antes do clímax filosófico e impact no título final
  { at: RISER_AT, file: "riser.wav", volume: 0.16 },
  { at: T.final, file: "impact.wav", volume: 0.22 },
];

export const Capitulo4: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Scene1 />
    <Scene2 />
    <Scene3 />
    <Scene4 />
    <Scene5 />

    <Audio src={staticFile("cap4.mp3")} volume={1} />
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s2f(s.at))} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

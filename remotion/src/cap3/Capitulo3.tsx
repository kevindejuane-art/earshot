import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { s2f } from "../anim";
import { C } from "../theme";
import { Scene1, Scene2, Scene3, Scene4, Scene5 } from "./Scenes";
import { CAL_DAYS, CARDS, CHAIN_AT, PILLS, RISER_AT, S, T, calCheckAt } from "./timing";

type Sfx = { at: number; file: string; volume: number };

/** Ticks do calendário: cada dia da 1ª semana e depois a virada de cada semana (para não virar metralhadora). */
const calTicks = Array.from({ length: CAL_DAYS }, (_, i) => i)
  .filter((i) => i < 7 || i % 7 === 6)
  .map((i) => ({ at: calCheckAt(i), file: "tick.wav", volume: 0.13 }));

/** Design de som: sempre entre 0.12 e 0.22 para nunca competir com a voz. */
const SFX: Sfx[] = [
  // whoosh nas trocas de fundo / abertura de cada regra
  ...[S.rule1, S.rule2, S.rule3, S.final].map((at) => ({ at: at - 0.12, file: "whoosh.wav", volume: 0.18 })),
  // tick nos cartões 01-02-03, nos mínimos e nos checks do calendário e da corrente
  ...CARDS.map((c) => ({ at: c.t, file: "tick.wav", volume: 0.18 })),
  ...PILLS.map((p) => ({ at: p.t, file: "tick.wav", volume: 0.2 })),
  { at: T.done, file: "tick.wav", volume: 0.2 },
  ...calTicks,
  { at: T.calendar + 0.2, file: "tick.wav", volume: 0.16 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: CHAIN_AT(i), file: "tick.wav", volume: 0.18 })),
  // soneca apertada: a autoconfiança cai
  { at: T.snooze, file: "drop.wav", volume: 0.22 },
  { at: T.melts, file: "impact.wav", volume: 0.13 },
  // riser antes de "Se você não quebrou a corrente hoje, você venceu o dia"
  { at: RISER_AT, file: "riser.wav", volume: 0.16 },
];

export const Capitulo3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Scene1 />
    <Scene2 />
    <Scene3 />
    <Scene4 />
    <Scene5 />

    <Audio src={staticFile("cap3.mp3")} volume={1} />
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s2f(s.at))} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { s2f } from "../anim";
import { C } from "../theme";
import { Scene1, Scene2, Scene3, Scene4a, Scene4b, Scene5 } from "./Scenes";
import { DAYS_LIT, LIST, REACTIONS, RISER_AT, S, T } from "./timing";

type Sfx = { at: number; file: string; volume: number };

/** Design de som: sempre entre 0.12 e 0.22 para nunca competir com a voz. */
const SFX: Sfx[] = [
  // whoosh nas trocas de fundo
  ...[S.days, S.thursday, S.weakness, S.brain, S.method].map((at) => ({ at: at - 0.12, file: "whoosh.wav", volume: 0.18 })),
  // tick a cada item da lista gigante, a cada dia que acende e a cada reação do cérebro
  ...LIST.map((it) => ({ at: it.t, file: "tick.wav", volume: 0.22 })),
  ...DAYS_LIT.map((at) => ({ at, file: "tick.wav", volume: 0.16 })),
  ...REACTIONS.map((r) => ({ at: r.t, file: "tick.wav", volume: 0.14 })),
  // quebra da quinta-feira e "joga tudo fora"
  { at: T.breakRule, file: "drop.wav", volume: 0.22 },
  { at: T.throwWord, file: "impact.wav", volume: 0.2 },
  // alerta do cérebro
  { at: T.survival, file: "impact.wav", volume: 0.12 },
  // riser antes de revelar "MÉTODO +1º TODO DIA" (o pico cai na revelação)
  { at: RISER_AT, file: "riser.wav", volume: 0.16 },
  { at: S.reveal, file: "whoosh.wav", volume: 0.14 },
];

export const Capitulo1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Scene1 />
    <Scene2 />
    <Scene3 />
    <Scene4a />
    <Scene4b />
    <Scene5 />

    <Audio src={staticFile("cap1.mp3")} volume={1} />
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s2f(s.at))} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

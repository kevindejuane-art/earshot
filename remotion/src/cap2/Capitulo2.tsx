import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { s2f } from "../anim";
import { C } from "../theme";
import { FIRST_HOUR_AT, FLY_FROM, FLY_TO, Scene1, Scene2, Scene3, Scene4, Scene5 } from "./Scenes";
import { RISER_AT, S, T, TEMPS } from "./timing";

type Sfx = { at: number; file: string; volume: number };

/** Instante em que o contador de voo chega em cada hora (2H…10H) na cena 4. */
const hourTimes = Array.from({ length: 9 }, (_, i) => FLY_FROM + ((i + 1) / 9) * (FLY_TO - FLY_FROM));

/** Design de som: sempre entre 0.12 e 0.22 para nunca competir com a voz. */
const SFX: Sfx[] = [
  // whoosh nas trocas de fundo
  ...[S.turn, S.plane, S.abyss, S.life].map((at) => ({ at: at - 0.12, file: "whoosh.wav", volume: 0.18 })),
  // tick a cada grau do termômetro (-10, -9, -8, -5, -1) e a cada hora de voo
  ...TEMPS.slice(0, 5).map((s) => ({ at: s.t, file: "tick.wav", volume: 0.2 })),
  { at: FIRST_HOUR_AT, file: "tick.wav", volume: 0.18 },
  ...hourTimes.map((at) => ({ at, file: "tick.wav", volume: 0.14 })),
  // 0°C: o gelo derrete / o avião erra o estado inteiro
  { at: T.zero, file: "impact.wav", volume: 0.22 },
  { at: T.state, file: "drop.wav", volume: 0.22 },
  // riser antes da virada final ("Mais um grau para cima todo dia")
  { at: RISER_AT, file: "riser.wav", volume: 0.16 },
];

export const Capitulo2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.black }}>
    <Scene1 />
    <Scene2 />
    <Scene3 />
    <Scene4 />
    <Scene5 />

    <Audio src={staticFile("cap2.mp3")} volume={1} />
    {SFX.map((s, i) => (
      <Sequence key={i} from={Math.max(0, s2f(s.at))} name={`sfx ${s.file}`} layout="none">
        <Audio src={staticFile(`sfx/${s.file}`)} volume={s.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

import React from "react";
import { Composition } from "remotion";
import { Capitulo1 } from "./cap1/Capitulo1";
import { CAP1_FRAMES } from "./cap1/timing";
import { Capitulo2 } from "./cap2/Capitulo2";
import { CAP2_FRAMES } from "./cap2/timing";
import { Capitulo3 } from "./cap3/Capitulo3";
import { CAP3_FRAMES } from "./cap3/timing";
import { Capitulo4 } from "./cap4/Capitulo4";
import { CAP4_FRAMES } from "./cap4/timing";
import { FPS, H, W } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    {/* O método +1º Todo Dia — Capítulo 1: o erro de tentar mudar tudo de uma vez */}
    <Composition id="Capitulo1" component={Capitulo1} durationInFrames={CAP1_FRAMES} fps={FPS} width={W} height={H} />
    {/* Capítulo 2: a matemática invisível de um grau */}
    <Composition id="Capitulo2" component={Capitulo2} durationInFrames={CAP2_FRAMES} fps={FPS} width={W} height={H} />
    {/* Capítulo 3: os três pilares do método +1º Todo Dia */}
    <Composition id="Capitulo3" component={Capitulo3} durationInFrames={CAP3_FRAMES} fps={FPS} width={W} height={H} />
    {/* Capítulo 4: o desafio e o encerramento */}
    <Composition id="Capitulo4" component={Capitulo4} durationInFrames={CAP4_FRAMES} fps={FPS} width={W} height={H} />
  </>
);

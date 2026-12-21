import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { enter, float, prog, s2f, shake } from "../anim";
import { C, COL_L, COL_R, FONT, S_SIZE, supportStyle, titleStyle } from "../theme";
import { Chip, Reveal, Scene, centerRow, useG } from "../ui";
import { Brain, Checklist, EnergyBar, SpikeChart, Timeline } from "./parts";
import { CAP1_FRAMES, DAYS, DAYS_LIT, LIST, REACTIONS, S, T } from "./timing";

const END = CAP1_FRAMES / 30;
const dim = (c: string, a: number) => (c === C.white ? `rgba(245,245,245,${a})` : `rgba(10,10,10,${a})`);

/** Título centralizado na zona superior (top 110). */
const TopTitle: React.FC<{ at: number; until?: number; color: string; top?: number; children: React.ReactNode }> = ({
  at,
  until,
  color,
  top = 110,
  children,
}) => (
  <Reveal at={at} until={until} style={{ ...centerRow, top }}>
    <h1 style={titleStyle(color)}>{children}</h1>
  </Reveal>
);

const Shaker: React.FC<{ times: number[]; amp?: number; children: React.ReactNode }> = ({ times, amp, children }) => {
  const f = useG();
  const s = shake(f, times, amp);
  return <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px)` }}>{children}</AbsoluteFill>;
};

/* ================================================================== */
/* CENA 1 — [0:00–0:18] SEGUNDA-FEIRA + lista gigante (fundo escuro)   */
/* ================================================================== */

export const Scene1: React.FC = () => (
  <Scene from={0} to={S.days} bg={C.black} fadeIn={false}>
    {/* Gancho: "Você já reparou..." */}
    <Reveal at={0.1} until={S.hookEnd} style={{ ...centerRow, top: 380 }}>
      <p style={supportStyle(C.gold)}>VOCÊ JÁ REPAROU?</p>
    </Reveal>
    <Reveal at={1.9} until={S.hookEnd} from="scale" style={{ ...centerRow, top: 476 }}>
      <h1 style={titleStyle(C.white)}>MUDAR DE VIDA</h1>
    </Reveal>
    <Reveal at={3.35} until={S.hookEnd} style={{ ...centerRow, top: 630 }}>
      <p style={supportStyle(dim(C.white, 0.65))}>SEMPRE DO MESMO JEITO</p>
    </Reveal>

    {/* Coluna esquerda: SEGUNDA-FEIRA */}
    <Reveal at={4.55} until={S.days} from="left" style={{ left: COL_L.left, width: COL_L.width, top: 300 }}>
      <h1 style={titleStyle(C.white)}>{"SEGUNDA-\nFEIRA"}</h1>
    </Reveal>
    <GoldBar at={4.9} until={S.days} left={COL_L.left} top={530} />
    <Reveal at={6.08} until={7.6} style={{ left: COL_L.left, top: 584 }}>
      <p style={supportStyle(dim(C.white, 0.7))}>ACORDA DECIDIDO</p>
    </Reveal>
    <Reveal at={7.7} until={S.days} style={{ left: COL_L.left, top: 584 }}>
      <p style={supportStyle(dim(C.white, 0.7))}>LISTA GIGANTE</p>
    </Reveal>
    <Counter at={10.3} until={S.days} left={COL_L.left} top={664} />

    {/* Coluna direita: a lista se preenchendo */}
    <Reveal at={7.75} until={S.days} from="right" floatAmp={0} style={{ left: COL_R.left, width: COL_R.width, top: 230 }}>
      <Checklist items={LIST} rowsAt={7.8} />
    </Reveal>
  </Scene>
);

const GoldBar: React.FC<{ at: number; until: number; left: number; top: number }> = ({ at, until, left, top }) => {
  const f = useG();
  if (f < s2f(at) || f >= s2f(until)) return null;
  const w = 140 * enter(f, at) + float(f, 10, 90);
  return <div style={{ position: "absolute", left, top, width: w, height: 10, borderRadius: 5, background: C.gold }} />;
};

const Counter: React.FC<{ at: number; until: number; left: number; top: number }> = ({ at, until, left, top }) => {
  const f = useG();
  const n = LIST.filter((it) => f >= s2f(it.t)).length;
  return (
    <Reveal at={at} until={until} style={{ left, top }}>
      <p style={supportStyle(C.gold)}>
        {n}/{LIST.length} METAS
      </p>
    </Reveal>
  );
};

/* ================================================================== */
/* CENA 2 — [0:18–0:24] três dias, energia 100%, IMPARÁVEL (claro)     */
/* ================================================================== */

export const Scene2: React.FC = () => {
  const f = useG();
  const energy = prog(f, 18.7, 22.9);
  return (
    <Scene from={S.days} to={S.thursday} bg={C.white}>
      <TopTitle at={18.4} until={21.2} color={C.black}>
        PRIMEIROS 3 DIAS
      </TopTitle>
      <TopTitle at={21.26} until={22.86} color={C.black}>
        DEU CERTO
      </TopTitle>
      <Reveal at={22.92} until={S.thursday} from="scale" style={{ ...centerRow, top: 100 }}>
        <h1 style={{ ...titleStyle(C.black), background: C.gold, padding: "4px 40px", borderRadius: 20 }}>IMPARÁVEL</h1>
      </Reveal>
      <Timeline dark={false} days={DAYS} litAt={DAYS_LIT} />
      <EnergyBar value={energy} dark={false} top={800} />
    </Scene>
  );
};

/* ================================================================== */
/* CENA 3 — [0:24–0:41] quinta-feira, queda, JOGA TUDO FORA, recomeço  */
/* ================================================================== */

export const Scene3: React.FC = () => {
  const f = useG();
  // a energia vai escorrendo a cada problema e cai de golpe quando a regra quebra
  const energy = interpolate(
    f,
    [24.1, 26.4, 26.8, T.work, 27.8, T.noEnergy, 29.3, T.breakRule, T.breakRule + 0.25].map(s2f),
    [1, 1, 0.82, 0.82, 0.62, 0.62, 0.4, 0.4, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  return (
    <Scene from={S.thursday} to={S.weakness} bg={C.black}>
      <Shaker times={[T.breakRule, T.throwWord]}>
        {/* 3a — quinta-feira */}
        <TopTitle at={T.thursdayWord} until={T.breakRule} color={C.white}>
          QUINTA-FEIRA
        </TopTitle>
        <Reveal at={T.breakRule + 0.05} until={S.throwAway} from="scale" style={{ ...centerRow, top: 110 }}>
          <h1 style={titleStyle(C.white)}>
            1 REGRA <span style={{ color: C.gold }}>QUEBRADA</span>
          </h1>
        </Reveal>
        {f < s2f(S.throwAway) && (
          <AbsoluteFill style={{ opacity: interpolate(f, [s2f(S.throwAway) - 9, s2f(S.throwAway)], [1, 0], { extrapolateLeft: "clamp" }) }}>
            <Timeline dark days={DAYS} litAt={[0, 0, 0]} thuAt={T.thursdayWord - 0.3} failAt={T.breakRule} />
            <div style={{ position: "absolute", ...centerRow, top: 690, gap: 40 }}>
              <Reveal inline at={T.sleep}>
                <Chip text="DORME MAL" color={C.white} border="rgba(245,245,245,0.3)" />
              </Reveal>
              <Reveal inline at={T.work} phase={40}>
                <Chip text="PROBLEMA NO TRABALHO" color={C.white} border="rgba(245,245,245,0.3)" />
              </Reveal>
              <Reveal inline at={T.noEnergy} phase={80}>
                <Chip text="SEM ENERGIA" color={C.white} border="rgba(245,245,245,0.3)" />
              </Reveal>
            </div>
            <EnergyBar value={energy} dark top={860} flicker={f >= s2f(T.breakRule)} />
          </AbsoluteFill>
        )}

        {/* 3b — a mente joga tudo fora */}
        <Reveal at={31.9} until={S.restart} style={{ left: COL_L.left, top: 330 }}>
          <p style={supportStyle(dim(C.white, 0.6))}>A MENTE DECIDE:</p>
        </Reveal>
        <Reveal at={T.throwWord - 0.1} until={S.restart} from="left" style={{ left: COL_L.left, width: COL_L.width, top: 420 }}>
          <h1 style={titleStyle(C.white)}>{"JOGA\nTUDO FORA"}</h1>
        </Reveal>
        <Reveal at={T.failedOne} until={S.restart} style={{ left: COL_L.left, top: 680 }}>
          <Chip text="1 FALHA = ZERO" color={C.black} bg={C.gold} />
        </Reveal>
        <Reveal at={31.85} until={S.restart} from="right" floatAmp={0} style={{ left: COL_R.left, width: COL_R.width, top: 230 }}>
          <Checklist items={LIST} rowsAt={31.85} prefilled breakAt={T.throwWord} />
        </Reveal>

        {/* 3c — de volta ao ponto de partida */}
        <Reveal at={S.restart + 0.1} until={S.weakness} from="scale" floatAmp={0} style={{ left: COL_L.left, top: 170 }}>
          <LoopArrow />
        </Reveal>
        <Reveal at={S.restart + 0.15} until={S.weakness} style={{ left: COL_R.left, top: 380 }}>
          <p style={supportStyle(C.gold)}>SEMANA SEGUINTE</p>
        </Reveal>
        <Reveal at={38.3} until={S.weakness} from="right" style={{ left: COL_R.left, width: COL_R.width, top: 470 }}>
          <h1 style={titleStyle(C.white)}>{"PONTO DE\nPARTIDA"}</h1>
        </Reveal>
      </Shaker>
    </Scene>
  );
};

/** Seta circular que leva de volta ao início (dentro da coluna esquerda, 740×740). */
const LoopArrow: React.FC = () => {
  const f = useG();
  const size = 740;
  const c = size / 2;
  const r = 250;
  const p = prog(f, T.back - 0.3, T.back + 1.5);
  const a0 = -Math.PI / 2;
  const sweep = Math.PI * 2 * 0.88 * p;
  const a1 = a0 + sweep;
  const pt = (a: number) => [c + r * Math.cos(a), c + r * Math.sin(a)] as const;
  const [sx, sy] = pt(a0);
  const [ex, ey] = pt(a1);
  const large = sweep > Math.PI ? 1 : 0;
  const head = 34;
  // tangente no fim do arco (sentido horário)
  const tx = -Math.sin(a1);
  const ty = Math.cos(a1);
  const nx = -ty;
  const ny = tx;
  const rot = float(f, 4, 200);
  return (
    <svg width={size} height={size} style={{ transform: `rotate(${rot}deg)` }}>
      <circle cx={c} cy={c} r={r} fill="none" stroke="rgba(245,245,245,0.1)" strokeWidth={16} />
      {p > 0.01 && (
        <>
          <path d={`M${sx} ${sy} A${r} ${r} 0 ${large} 1 ${ex} ${ey}`} fill="none" stroke={C.gold} strokeWidth={16} strokeLinecap="round" />
          <polygon
            points={`${ex + tx * head},${ey + ty * head} ${ex + nx * head * 0.8},${ey + ny * head * 0.8} ${ex - nx * head * 0.8},${ey - ny * head * 0.8}`}
            fill={C.gold}
          />
        </>
      )}
      <circle cx={sx} cy={sy} r={22 + 3 * Math.sin(f / 6)} fill={C.white} />
    </svg>
  );
};

/* ================================================================== */
/* CENA 4 — [0:41–1:08] NÃO É FRAQUEZA → MODO DE SOBREVIVÊNCIA         */
/* ================================================================== */

export const Scene4a: React.FC = () => (
  <Scene from={S.weakness} to={S.brain} bg={C.white}>
    <Reveal at={40.94} until={S.notWeak} style={{ ...centerRow, top: 290 }}>
      <p style={supportStyle(dim(C.black, 0.55))}>O QUE A MAIORIA ACHA</p>
    </Reveal>
    <Reveal at={43.2} until={S.notWeak} from="scale" style={{ ...centerRow, top: 384 }}>
      <h1 style={titleStyle(C.black)}>{"FALTA DE\nFORÇA DE VONTADE"}</h1>
    </Reveal>
    <Reveal at={45.1} until={S.notWeak} style={{ ...centerRow, top: 640 }}>
      <Chip text="A VERDADE É OUTRA" color={C.black} bg={C.gold} />
    </Reveal>

    <TopTitle at={47.3} until={S.brain} color={C.black}>
      NÃO É FRAQUEZA
    </TopTitle>
    <Grid100 at={47.6} fillAt={50.28} until={S.brain} />
    <Reveal at={50.5} until={S.brain} style={{ ...centerRow, top: 790 }}>
      <Chip text="100% DE UMA VEZ" color={C.black} bg={C.gold} />
    </Reveal>
  </Scene>
);

/** 100 quadradinhos que acendem todos de uma vez ("mudar tudo de uma vez só"). */
const Grid100: React.FC<{ at: number; fillAt: number; until: number }> = ({ at, fillAt, until }) => {
  const f = useG();
  const cell = 32;
  const gap = 8;
  const size = 10 * cell + 9 * gap;
  return (
    <Reveal at={at} until={until} from="scale" style={{ left: (1920 - size) / 2, top: 290 }}>
      <svg width={size} height={size} style={{ transform: `scale(${1 + 0.012 * Math.sin(f / 14)})` }}>
        {new Array(100).fill(0).map((_, k) => {
          const i = k % 10;
          const j = Math.floor(k / 10);
          const on = enter(f, fillAt, Math.round((i + j) * 0.7));
          return (
            <rect
              key={k}
              x={i * (cell + gap)}
              y={j * (cell + gap)}
              width={cell}
              height={cell}
              rx={7}
              fill={on > 0.02 ? C.gold : "transparent"}
              fillOpacity={on}
              stroke={on > 0.5 ? C.gold : "rgba(10,10,10,0.18)"}
              strokeWidth={3}
            />
          );
        })}
      </svg>
    </Reveal>
  );
};

export const Scene4b: React.FC = () => {
  const f = useG();
  return (
    <Scene from={S.brain} to={S.method} bg={C.black}>
      <Shaker times={[T.survival]} amp={7}>
        <TopTitle at={53.7} until={T.survival - 0.06} color={C.white}>
          MUDANÇAS BRUSCAS
        </TopTitle>
        <Reveal at={T.survival} until={S.method} from="scale" style={{ ...centerRow, top: 110 }}>
          <h1 style={titleStyle(C.white)}>
            MODO DE <span style={{ color: C.gold }}>SOBREVIVÊNCIA</span>
          </h1>
        </Reveal>

        {/* coluna esquerda: o cérebro (acalma → alerta) */}
        <Reveal at={52.2} until={S.method} from="scale" floatAmp={6} style={{ left: COL_L.left + (COL_L.width - 620) / 2, top: 300 }}>
          <Brain alertAt={T.survival} size={380} />
        </Reveal>

        {/* coluna direita: gráfico 0% → 100% */}
        <Reveal at={52.4} until={S.fights} from="right" floatAmp={0} style={{ left: COL_R.left, top: 330 }}>
          <SpikeChart drawFrom={52.6} spikeAt={T.spike} width={COL_R.width} height={420} />
        </Reveal>
        <Reveal at={T.spike + 0.15} until={S.fights} style={{ left: COL_R.left + 150, top: 800 }}>
          <Chip text="MUDANÇA BRUSCA" color={C.gold} border={C.gold} />
        </Reveal>

        {/* coluna direita: o que ele faz contra você */}
        {f >= s2f(S.fights) &&
          REACTIONS.map((r, i) => (
            <Reveal key={r.label} at={r.t} until={S.method} from="right" phase={i * 30} style={{ left: COL_R.left, top: 350 + i * 130 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
                <svg width={60} height={60}>
                  <circle cx={30} cy={30} r={28} fill={C.gold} />
                  <rect x={26} y={13} width={8} height={22} rx={4} fill={C.black} />
                  <circle cx={30} cy={45} r={4.5} fill={C.black} />
                </svg>
                <p style={supportStyle(C.white)}>{r.label}</p>
              </div>
            </Reveal>
          ))}
      </Shaker>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 5 — [1:08–1:21] MÉTODO +1º TODO DIA (amarelo, texto preto)     */
/* ================================================================== */

const GX0 = 200;
const GX1 = 1720;
const STEPS = 8;
const STEP_TOP = 400;
const STEP_BOTTOM = 820;

const smooth = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const waveY = (u: number) => 585 - 225 * Math.sin(u * Math.PI * 5.2 + 0.4) * (0.5 + 0.5 * Math.sin(u * Math.PI));
const stepsY = (u: number) => {
  let lvl = 0;
  for (let j = 1; j < STEPS; j++) lvl += smooth((u - j / STEPS) / 0.008 + 0.5);
  return STEP_BOTTOM - lvl * ((STEP_BOTTOM - STEP_TOP) / (STEPS - 1));
};

export const Scene5: React.FC = () => {
  const f = useG();
  const draw = prog(f, 68.4, 70.6);
  const morph = prog(f, S.reveal, S.reveal + 1.3);
  const N = 360;
  const pts: string[] = [];
  const shown = Math.max(2, Math.round(N * draw));
  for (let k = 0; k < shown; k++) {
    const u = k / (N - 1);
    const y = waveY(u) * (1 - morph) + stepsY(u) * morph;
    pts.push(`${(GX0 + u * (GX1 - GX0)).toFixed(1)},${y.toFixed(1)}`);
  }
  // ponto que percorre a montanha-russa e depois sobe os degraus
  const ride = morph < 1 ? ((f - s2f(68.4)) / 110) % 1 : prog(f, S.reveal + 1.3, END - 0.4);
  const ru = Math.min(ride, draw);
  const dotY = waveY(ru) * (1 - morph) + stepsY(ru) * morph;
  const strokeO = 0.35 + 0.65 * morph;

  return (
    <Scene from={S.method} to={END} bg={C.gold}>
      <TopTitle at={67.75} until={T.rollercoaster - 0.06} color={C.black}>
        O MÉTODO QUE SUBSTITUI
      </TopTitle>
      <TopTitle at={T.rollercoaster} until={S.reveal - 0.06} color={C.black}>
        MONTANHA-RUSSA
      </TopTitle>
      <Reveal at={S.reveal} from="scale" dist={0} style={{ ...centerRow, top: 110 }}>
        <h1 style={titleStyle(C.black)}>MÉTODO +1º TODO DIA</h1>
      </Reveal>

      {f >= s2f(68.4) && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <polyline
            points={pts.join(" ")}
            fill="none"
            stroke={C.black}
            strokeOpacity={strokeO}
            strokeWidth={10 + 2 * morph}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={GX0 + ru * (GX1 - GX0)} cy={dotY - 6 * morph} r={18 + 2 * Math.sin(f / 5)} fill={C.black} />
          {morph > 0.6 &&
            new Array(STEPS).fill(0).map((_, k) => {
              const a = enter(f, S.reveal + 1.1, k * 5);
              const treadY = stepsY((k + 0.5) / STEPS);
              return (
                <text
                  key={k}
                  x={GX0 + ((k + 0.5) / STEPS) * (GX1 - GX0)}
                  y={treadY - 40 - (1 - a) * 20 + float(f, 3, 90, k * 12)}
                  textAnchor="middle"
                  fontFamily={FONT}
                  fontWeight={700}
                  fontSize={S_SIZE}
                  fill={C.black}
                  opacity={a}
                >
                  +1º
                </text>
              );
            })}
        </svg>
      )}

      <div style={{ position: "absolute", ...centerRow, top: 890, gap: 40 }}>
        <Reveal inline at={T.motivation} until={S.reveal - 0.06}>
          <Chip text="MOTIVAÇÃO" color={C.black} border={C.black} />
        </Reveal>
        <Reveal inline at={T.quit} until={S.reveal - 0.06} phase={40}>
          <Chip text="DESISTÊNCIA" color={C.black} border={C.black} />
        </Reveal>
      </div>
      <Reveal at={T.small} style={{ ...centerRow, top: 890 }}>
        <Chip text="PEQUENO DEMAIS PARA FALHAR" color={C.black} border={C.black} />
      </Reveal>
    </Scene>
  );
};

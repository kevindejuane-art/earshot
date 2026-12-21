import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { enter, float, prog, s2f } from "../anim";
import { C, COL_L, COL_R, FONT, S_SIZE, supportStyle, titleStyle } from "../theme";
import { Chip, Reveal, Scene, Shaker, TopTitle, centerRow, dim, useG } from "../ui";
import { ICE_W, IceBlock, Plane, THERMO_W, Thermometer, stepValue } from "./parts";
import { CAP2_FRAMES, S, T, TEMPS } from "./timing";

const END = CAP2_FRAMES / 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* posições comuns das duas cenas do gelo */
const THERMO_LEFT = COL_L.left + 20;
const THERMO_TOP = 300;
const READOUT_LEFT = THERMO_LEFT + THERMO_W + 30;
const ICE_LEFT = COL_R.left + (COL_R.width - ICE_W) / 2;
const ICE_TOP = 290;

const Readout: React.FC<{ temp: number; color: string; punchAt?: number }> = ({ temp, color, punchAt }) => {
  const f = useG();
  const v = Math.round(temp);
  const punch = punchAt !== undefined && f >= s2f(punchAt) ? 1 + 0.18 * (1 - enter(f, punchAt)) : 1;
  return (
    <h1 style={{ ...titleStyle(color), fontVariantNumeric: "tabular-nums", transform: `scale(${punch})`, transformOrigin: "left center" }}>
      {v === 0 ? "0" : v}°C
    </h1>
  );
};

/* ================================================================== */
/* CENA 1 — intro + bloco de gelo de -10°C a -1°C (fundo escuro)        */
/* ================================================================== */

export const Scene1: React.FC = () => {
  const f = useG();
  const temp = stepValue(f, TEMPS.slice(0, 5));
  const tremble = prog(f, 17.6, 18.4);
  return (
    <Scene from={0} to={S.turn} bg={C.black} fadeIn={false}>
      {/* intro */}
      <Reveal at={0.9} until={5.05} style={{ ...centerRow, top: 350 }}>
        <p style={supportStyle(C.gold)}>UM AJUSTE MINÚSCULO</p>
      </Reveal>
      <Reveal at={T.wins} until={5.05} from="scale" style={{ ...centerRow, top: 440 }}>
        <h1 style={titleStyle(C.white)}>{"VENCE QUALQUER\nESFORÇO GIGANTE"}</h1>
      </Reveal>
      <TopTitle at={T.twoImages} until={S.ice} color={C.white} top={260}>
        2 IMAGENS
      </TopTitle>
      <Reveal at={T.twoImages + 0.25} until={S.ice} from="scale" style={{ ...centerRow, top: 470, gap: 220, alignItems: "center" }}>
        <svg width={220} height={220}>
          <rect x={30} y={30} width={160} height={160} rx={26} fill={C.white} fillOpacity={0.9} />
          <line x1={64} y1={64} x2={64} y2={130} stroke={C.black} strokeOpacity={0.15} strokeWidth={10} strokeLinecap="round" />
        </svg>
        <svg width={220} height={220}>
          <Plane x={110} y={110} angle={-20} color={C.gold} scale={2.2} />
        </svg>
      </Reveal>

      {/* bloco de gelo */}
      <TopTitle at={T.block} until={T.nothing - 0.06} color={C.white}>
        BLOCO DE GELO
      </TopTitle>
      <TopTitle at={T.nothing} until={T.outside - 0.06} color={C.white}>
        NADA ACONTECE?
      </TopTitle>
      <TopTitle at={T.outside} until={S.turn} color={C.white}>
        CALOR JOGADO FORA?
      </TopTitle>

      <Reveal at={8.4} until={S.turn} from="left" floatAmp={3} style={{ left: THERMO_LEFT, top: THERMO_TOP }}>
        <Thermometer temp={temp} ink={C.white} mercury={C.gold} faint={dim(C.white, 0.45)} />
      </Reveal>
      <Reveal at={TEMPS[0].t} until={S.turn} from="left" style={{ left: READOUT_LEFT, top: 560 }}>
        <Readout temp={temp} color={C.white} />
      </Reveal>

      <Reveal at={T.block + 0.1} until={S.turn} from="scale" floatAmp={0} style={{ left: ICE_LEFT, top: ICE_TOP }}>
        <IceBlock melt={0} tremble={tremble} />
      </Reveal>
      <Reveal at={T.hard + 0.1} until={S.turn} style={{ left: COL_R.left, width: COL_R.width, top: 870, display: "flex", justifyContent: "center" }}>
        <Chip text="CONTINUA INTACTO" color={C.white} border={dim(C.white, 0.35)} />
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 2 — 0°C: o bloco derrete, PONTO DE VIRADA (amarelo, texto preto) */
/* ================================================================== */

export const Scene2: React.FC = () => {
  const f = useG();
  const temp = stepValue(f, TEMPS.slice(4), 0.5);
  const melt = interpolate(f, [s2f(T.melt), s2f(T.melt + 1.6)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <Scene from={S.turn} to={S.plane} bg={C.gold}>
      <Shaker times={[T.zero]} amp={10}>
        <TopTitle at={T.oneMore - 0.1} until={T.melt - 0.06} color={C.black}>
          SÓ MAIS 1°
        </TopTitle>
        <Reveal at={T.melt} until={S.plane} from="scale" style={{ ...centerRow, top: 110 }}>
          <h1 style={titleStyle(C.black)}>PONTO DE VIRADA</h1>
        </Reveal>

        <div style={{ position: "absolute", left: THERMO_LEFT, top: THERMO_TOP, transform: `translateY(${float(f, 3, 150)}px)` }}>
          <Thermometer temp={temp} ink={C.black} mercury={C.black} faint={dim(C.black, 0.5)} />
        </div>
        <div style={{ position: "absolute", left: READOUT_LEFT, top: 560, transform: `translateY(${float(f, 4, 150)}px)` }}>
          <Readout temp={temp} color={C.black} punchAt={T.zero} />
        </div>

        <div style={{ position: "absolute", left: ICE_LEFT, top: ICE_TOP }}>
          <IceBlock melt={melt} tremble={1 - prog(f, T.zero, T.melt)} outline={C.black} />
        </div>

        <Reveal at={T.notLost} until={S.plane} style={{ ...centerRow, top: 880 }}>
          <Chip text="O ESFORÇO SE ACUMULOU" color={C.black} border={C.black} />
        </Reveal>
      </Shaker>
    </Scene>
  );
};

/* ================================================================== */
/* Rotas do avião                                                      */
/* ================================================================== */

const Legend: React.FC<{ ink: string; hours: number; at: number; until?: number }> = ({ ink, hours, at, until }) => (
  <Reveal at={at} until={until} style={{ ...centerRow, top: 880, gap: 64, alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <svg width={80} height={12}>
        <line x1={4} y1={6} x2={76} y2={6} stroke={ink} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" />
      </svg>
      <p style={supportStyle(ink)}>ROTA PLANEJADA</p>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <svg width={80} height={12}>
        <line x1={4} y1={6} x2={76} y2={6} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
      </svg>
      <p style={supportStyle(ink)}>DESVIO DE 1°</p>
    </div>
    <Chip text={`VOO: ${hours}H`} color={C.black} bg={C.gold} />
  </Reveal>
);

/* CENA 3 — decolagem + primeira hora (fundo claro) */
const C_O = { x: 330, y: 640 };
const C_NY = 1640;
const C_ANG = -3.5; // graus (visual)
export const FIRST_HOUR_AT = 43.46; // "hora"

export const Scene3: React.FC = () => {
  const f = useG();
  const planned = prog(f, T.spNy, T.spNy + 1.1);
  const p =
    f < s2f(FIRST_HOUR_AT)
      ? interpolate(f, [s2f(T.takeoff), s2f(FIRST_HOUR_AT)], [0, 0.5], { ...clamp, easing: Easing.inOut(Easing.cubic) })
      : interpolate(f, [s2f(FIRST_HOUR_AT), s2f(S.abyss)], [0.5, 0.56], clamp);
  const L = C_NY - C_O.x;
  const rad = (C_ANG * Math.PI) / 180;
  const px = C_O.x + L * p * Math.cos(rad);
  const py = C_O.y + L * p * Math.sin(rad);
  const arc = enter(f, T.oneDeg);
  const arcR = 300;
  const hours = f >= s2f(FIRST_HOUR_AT) ? 1 : 0;
  const lbl = { fontFamily: FONT, fontWeight: 700, fontSize: S_SIZE, letterSpacing: "0.04em" } as const;
  return (
    <Scene from={S.plane} to={S.abyss} bg={C.white}>
      <TopTitle at={36.0} until={T.oneDeg - 0.5} color={C.black}>
        SÃO PAULO – NOVA YORK
      </TopTitle>
      <TopTitle at={T.oneDeg - 0.4} until={T.nobody - 0.06} color={C.black}>
        DESVIO DE 1°
      </TopTitle>
      <TopTitle at={T.nobody} until={S.abyss} color={C.black}>
        NINGUÉM PERCEBE
      </TopTitle>

      <Reveal at={36.8} until={S.abyss} floatAmp={0} from="scale" dist={0} style={{ left: 0, top: 0 }}>
        <svg width={1920} height={1080}>
          {/* SP e NY (textos fora das linhas) */}
          <text x={C_O.x - 60} y={C_O.y + 16} textAnchor="end" fill={C.black} {...lbl}>
            SP
          </text>
          <circle cx={C_O.x} cy={C_O.y} r={16} fill={C.black} />
          {planned > 0 && (
            <>
              <line
                x1={C_O.x}
                y1={C_O.y}
                x2={C_O.x + L * planned}
                y2={C_O.y}
                stroke={C.black}
                strokeWidth={6}
                strokeDasharray="18 16"
                strokeLinecap="round"
                strokeDashoffset={-f * 0.6}
              />
              <g opacity={prog(f, T.spNy + 0.8, T.spNy + 1.3)}>
                <circle cx={C_NY} cy={C_O.y} r={22 + 3 * Math.sin(f / 7)} fill="none" stroke={C.black} strokeWidth={6} />
                <circle cx={C_NY} cy={C_O.y} r={8} fill={C.black} />
                <text x={C_NY + 50} y={C_O.y + 16} fill={C.black} {...lbl}>
                  NY
                </text>
              </g>
            </>
          )}
          {/* arco marcando 1° */}
          {arc > 0 && (
            <g opacity={arc}>
              <path
                d={`M${C_O.x + arcR} ${C_O.y} A${arcR} ${arcR} 0 0 0 ${C_O.x + arcR * Math.cos(rad)} ${C_O.y + arcR * Math.sin(rad)}`}
                fill="none"
                stroke={C.gold}
                strokeWidth={10}
                strokeLinecap="round"
              />
              <line
                x1={C_O.x}
                y1={C_O.y}
                x2={C_O.x + (arcR + 60) * Math.cos(rad)}
                y2={C_O.y + (arcR + 60) * Math.sin(rad)}
                stroke={C.gold}
                strokeWidth={6}
                strokeDasharray="10 10"
                opacity={1 - prog(f, T.takeoff, T.takeoff + 0.8)}
              />
              <text x={C_O.x + arcR + 4} y={C_O.y + 80} textAnchor="middle" fill={C.black} {...lbl}>
                1°
              </text>
            </g>
          )}
          {/* rota real (desviada) atrás do avião */}
          {p > 0 && <line x1={C_O.x} y1={C_O.y} x2={px} y2={py} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />}
          {f >= s2f(39.4) && (
            <g opacity={enter(f, 39.4)}>
              <Plane x={px} y={py - 34 + float(f, 3, 60)} angle={C_ANG} color={C.black} scale={0.9} />
            </g>
          )}
        </svg>
      </Reveal>
      <Legend ink={C.black} hours={hours} at={T.oneDeg + 0.2} until={S.abyss} />
    </Scene>
  );
};

/* CENA 4 — 10 horas de voo, zoom-out e o abismo (fundo escuro) */
const D_O = { x: 330, y: 720 };
const D_NY = 1640;
const D_L = D_NY - D_O.x;
const devY = (u: number) => D_O.y - 380 * (0.1 * u + 0.9 * u * u);
export const FLY_FROM = 47.0;
export const FLY_TO = 50.6;

export const Scene4: React.FC = () => {
  const f = useG();
  const zoom = interpolate(f, [s2f(S.abyss), s2f(S.abyss + 0.6)], [1.8, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const u = interpolate(f, [s2f(FLY_FROM), s2f(FLY_TO)], [0.1, 1], clamp);
  const hours = Math.min(10, 1 + Math.floor(((u - 0.1) / 0.9) * 9 + 1e-6));
  const pts: string[] = [];
  const N = 120;
  for (let k = 0; k <= N; k++) {
    const uu = (k / N) * u;
    pts.push(`${(D_O.x + D_L * uu).toFixed(1)},${devY(uu).toFixed(1)}`);
  }
  const px = D_O.x + D_L * u;
  const py = devY(u);
  const du = 0.001;
  const ang = (Math.atan2(devY(u + du) - devY(u), D_L * du) * 180) / Math.PI;
  const gap = enter(f, T.state);
  const airport = f >= s2f(T.airport) ? 1 + 0.25 * Math.max(0, Math.sin((f - s2f(T.airport)) / 4)) : 1;
  // faixa destacando o vão entre a rota planejada e a real
  const band: string[] = [];
  for (let k = 0; k <= 60; k++) {
    const uu = 0.35 + (k / 60) * 0.65;
    band.push(`${(D_O.x + D_L * uu).toFixed(1)},${devY(uu).toFixed(1)}`);
  }
  band.push(`${D_NY},${D_O.y}`, `${D_O.x + D_L * 0.35},${D_O.y}`);
  const lbl = { fontFamily: FONT, fontWeight: 700, fontSize: S_SIZE, letterSpacing: "0.04em" } as const;
  const gx = D_NY;
  return (
    <Scene from={S.abyss} to={S.life} bg={C.black}>
      <Shaker times={[T.state]} amp={12}>
        <TopTitle at={47.1} until={T.state - 0.06} color={C.white}>
          10 HORAS DEPOIS
        </TopTitle>
        <Reveal at={T.state} until={T.hundreds - 0.06} from="scale" style={{ ...centerRow, top: 110 }}>
          <h1 style={titleStyle(C.white)}>
            ERRA O <span style={{ color: C.gold }}>ESTADO INTEIRO</span>
          </h1>
        </Reveal>
        <Reveal at={T.hundreds} until={S.life} from="scale" style={{ ...centerRow, top: 110 }}>
          <h1 style={titleStyle(C.white)}>
            CENTENAS DE <span style={{ color: C.gold }}>KM</span>
          </h1>
        </Reveal>

        <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: `${D_O.x}px ${D_O.y}px` }}>
          <svg width={1920} height={1080}>
            {gap > 0 && <polygon points={band.join(" ")} fill={C.gold} opacity={0.16 * gap} />}
            <text x={D_O.x - 60} y={D_O.y + 16} textAnchor="end" fill={C.white} {...lbl}>
              SP
            </text>
            <circle cx={D_O.x} cy={D_O.y} r={16} fill={C.white} />
            <line x1={D_O.x} y1={D_O.y} x2={D_NY} y2={D_O.y} stroke={C.white} strokeWidth={6} strokeDasharray="18 16" strokeLinecap="round" strokeDashoffset={-f * 0.6} />
            <circle cx={D_NY} cy={D_O.y} r={(22 + 3 * Math.sin(f / 7)) * airport} fill="none" stroke={C.white} strokeWidth={6} />
            <circle cx={D_NY} cy={D_O.y} r={8} fill={C.white} />
            <text x={D_NY + 50} y={D_O.y + 16} fill={C.white} {...lbl}>
              NY
            </text>
            <polyline points={pts.join(" ")} fill="none" stroke={C.gold} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            {/* seta dupla marcando o vão */}
            {gap > 0 && (
              <g stroke={C.white} strokeWidth={6} strokeLinecap="round" opacity={gap}>
                <line x1={gx} y1={devY(1) + 50} x2={gx} y2={devY(1) + 50 + (D_O.y - 50 - devY(1) - 50) * gap} />
                <path d={`M${gx - 16} ${devY(1) + 66} L${gx} ${devY(1) + 50} L${gx + 16} ${devY(1) + 66}`} fill="none" />
                {gap > 0.9 && <path d={`M${gx - 16} ${D_O.y - 66} L${gx} ${D_O.y - 50} L${gx + 16} ${D_O.y - 66}`} fill="none" />}
              </g>
            )}
            <Plane x={px} y={py - 40 * (1 - u) + float(f, 3, 60)} angle={ang} color={C.gold} scale={0.9} />
          </svg>
        </AbsoluteFill>
        <Legend ink={C.white} hours={hours} at={S.abyss} />
      </Shaker>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 5 — na sua vida: a direção decide (fundo claro)                */
/* ================================================================== */

const E_O = { x: 240, y: 620 };
const E_L = 1460;
const expo = (u: number) => (Math.exp(2.6 * u) - 1) / (Math.exp(2.6) - 1);
const upY = (u: number) => E_O.y - 330 * expo(u);
const downY = (u: number) => E_O.y + 290 * expo(u);

const curve = (fy: (u: number) => number, upto: number) => {
  const pts: string[] = [];
  const N = 140;
  for (let k = 0; k <= N; k++) {
    const u = (k / N) * upto;
    pts.push(`${(E_O.x + E_L * u).toFixed(1)},${fy(u).toFixed(1)}`);
  }
  return pts.join(" ");
};

export const Scene5: React.FC = () => {
  const f = useG();
  // parte 1: um dia não define
  const base = prog(f, 55.6, 56.9);
  const spikeAmp = (at: number) => {
    if (f < s2f(at)) return 0;
    const up = enter(f, at);
    const settle = interpolate(f, [s2f(at + 1.0), s2f(at + 2.0)], [1, 0.25], { ...clamp, easing: Easing.out(Easing.cubic) });
    return up * settle;
  };
  const sUp = spikeAmp(T.perfect);
  const sDown = spikeAmp(T.bad);
  const noise: string[] = [];
  const N = 220;
  for (let k = 0; k <= N * base; k++) {
    const x = 200 + (k / N) * 1520;
    const bump = (cx: number, w: number) => Math.exp(-(((x - cx) / w) ** 2));
    const y = 620 + 6 * Math.sin(x / 38 + f / 9) - 200 * sUp * bump(700, 36) + 200 * sDown * bump(1200, 36);
    noise.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const part1O = interpolate(f, [s2f(S.direction) - 9, s2f(S.direction)], [1, 0], clamp);

  // parte 2: duas direções
  const ghosts = prog(f, 64.3, 65.2) * (1 - prog(f, S.up, S.up + 1));
  const up = prog(f, S.up + 0.1, S.up + 3.6);
  const down = prog(f, S.down + 0.1, S.down + 3.4);
  const pulse = 1 + 0.15 * Math.sin(f / 5);

  return (
    <Scene from={S.life} to={END} bg={C.white}>
      <TopTitle at={55.5} until={58.86} color={C.black}>
        NA SUA VIDA
      </TopTitle>
      <TopTitle at={58.92} until={S.direction} color={C.black}>
        1 DIA NÃO DEFINE
      </TopTitle>
      <TopTitle at={S.direction + 0.06} until={T.level - 0.06} color={C.black}>
        É A DIREÇÃO
      </TopTitle>
      <TopTitle at={T.level} until={T.sink - 0.06} color={C.black}>
        OUTRO NÍVEL EM 1 ANO
      </TopTitle>
      <Reveal at={T.sink} from="scale" style={{ ...centerRow, top: 110 }}>
        <h1 style={titleStyle(C.black)}>AFUNDA EM SILÊNCIO</h1>
      </Reveal>

      {f < s2f(S.direction) && (
        <AbsoluteFill style={{ opacity: part1O }}>
          <svg width={1920} height={1080}>
            {noise.length > 1 && <polyline points={noise.join(" ")} fill="none" stroke={C.black} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
          </svg>
          <Reveal at={T.perfect + 0.1} style={{ left: 780, top: 380 }}>
            <Chip text="DIA PERFEITO" color={C.black} bg={C.gold} />
          </Reveal>
          <Reveal at={T.bad + 0.1} style={{ left: 1280, top: 760 }}>
            <Chip text="DIA RUIM" color={C.black} border={C.black} />
          </Reveal>
        </AbsoluteFill>
      )}

      {f >= s2f(S.direction) && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {ghosts > 0 && (
            <g opacity={ghosts * 0.3} stroke={C.black} strokeWidth={5} strokeDasharray="12 14" fill="none">
              <polyline points={curve(upY, 1)} />
              <polyline points={curve(downY, 1)} />
            </g>
          )}
          {down > 0 && (
            <>
              <polyline points={curve(downY, down)} fill="none" stroke={C.black} strokeOpacity={0.4} strokeWidth={10} strokeLinecap="round" />
              <circle cx={E_O.x + E_L * down} cy={downY(down)} r={14} fill={C.black} fillOpacity={0.4} />
            </>
          )}
          {up > 0 && (
            <>
              <polyline points={curve(upY, up)} fill="none" stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
              <circle cx={E_O.x + E_L * up} cy={upY(up)} r={16 * (up >= 1 ? pulse : 1)} fill={C.gold} stroke={C.black} strokeWidth={4} />
            </>
          )}
          <circle cx={E_O.x} cy={E_O.y} r={18 * (1 + 0.08 * Math.sin(f / 6))} fill={C.black} opacity={enter(f, S.direction + 0.1)} />
        </svg>
      )}
      <Reveal at={S.up + 0.3} style={{ left: E_O.x, top: 330 }}>
        <Chip text="+1° TODO DIA" color={C.black} bg={C.gold} />
      </Reveal>
      <Reveal at={S.down + 0.15} style={{ left: E_O.x, top: 790 }}>
        <Chip text="-1° TODO DIA" color={dim(C.black, 0.6)} border={dim(C.black, 0.4)} />
      </Reveal>
    </Scene>
  );
};

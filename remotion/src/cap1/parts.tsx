import React from "react";
import { Easing, interpolate } from "remotion";
import { enter, float, prog, s2f } from "../anim";
import { C, FONT, S_SIZE, supportStyle } from "../theme";
import { useG } from "../ui";

/* ------------------------------------------------------------------ */
/* Checklist (lista gigante da segunda-feira)                          */
/* ------------------------------------------------------------------ */

const ROW_H = 92;
const ROW_GAP = 18;
const BOX = 56;

export const Checklist: React.FC<{
  items: readonly { t: number; label: string }[];
  /** Quando as linhas vazias aparecem. */
  rowsAt: number;
  /** Se definido, a lista quebra e os itens caem. */
  breakAt?: number;
  /** Itens já marcados desde o início (reaparição na quinta-feira). */
  prefilled?: boolean;
}> = ({ items, rowsAt, breakAt, prefilled }) => {
  const f = useG();
  const broken = breakAt !== undefined && f >= s2f(breakAt);
  const cardO = breakAt === undefined ? 1 : interpolate(f, [s2f(breakAt), s2f(breakAt) + 8], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cardShift = broken ? 0 : float(f, 3, 170);
  return (
    <div
      style={{
        position: "relative",
        padding: 44,
        borderRadius: 30,
        border: `3px solid rgba(245,245,245,${0.16 * cardO})`,
        background: `rgba(245,245,245,${0.03 * cardO})`,
        transform: `translateY(${cardShift}px)`,
      }}
    >
      {items.map((it, i) => {
        const appear = enter(f, rowsAt, i * 3);
        const fill = prefilled ? 1 : enter(f, it.t);
        const filled = prefilled || f >= s2f(it.t);
        // queda com gravidade, um item depois do outro
        let fy = 0;
        let rot = 0;
        let fo = 1;
        if (breakAt !== undefined) {
          // de baixo para cima: cada item só cai depois do que está abaixo, então nunca se cruzam
          const d = f - s2f(breakAt) - (items.length - 1 - i) * 4;
          if (d > 0) {
            fy = 0.5 * 2.6 * d * d;
            rot = d * (i % 2 === 0 ? -0.5 : 0.5);
            fo = interpolate(d, [4, 18], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          }
        }
        return (
          <div
            key={it.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 36,
              height: ROW_H,
              marginTop: i === 0 ? 0 : ROW_GAP,
              opacity: appear * fo,
              transform: `translateX(${(1 - appear) * 60}px) translateY(${fy}px) rotate(${rot}deg)`,
            }}
          >
            <svg width={BOX} height={BOX} style={{ flexShrink: 0 }}>
              <rect
                x={2}
                y={2}
                width={BOX - 4}
                height={BOX - 4}
                rx={12}
                fill={filled ? C.gold : "transparent"}
                stroke={filled ? C.gold : "rgba(245,245,245,0.35)"}
                strokeWidth={3}
                transform={`rotate(0) scale(1)`}
              />
              {filled && (
                <path
                  d="M15 29 L25 39 L42 19"
                  fill="none"
                  stroke={C.black}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={44}
                  strokeDashoffset={44 * (1 - fill)}
                />
              )}
            </svg>
            <div style={{ position: "relative", height: S_SIZE * 1.2, flex: 1 }}>
              {/* linha vazia (placeholder) enquanto o item ainda não foi falado */}
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: 0,
                  height: 18,
                  width: 260 + (i % 3) * 80,
                  borderRadius: 9,
                  background: "rgba(245,245,245,0.12)",
                  opacity: 1 - fill,
                }}
              />
              <div
                style={{
                  ...supportStyle(C.white),
                  position: "absolute",
                  top: 0,
                  left: 0,
                  whiteSpace: "nowrap",
                  opacity: fill,
                  transform: `translateX(${(1 - fill) * 30}px)`,
                }}
              >
                {it.label}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Linha do tempo SEG → SEX                                            */
/* ------------------------------------------------------------------ */

const NODE = 104;
const X0 = 240;
const STEP = 360;
export const TL_Y = 500;

export const Timeline: React.FC<{
  dark: boolean;
  days: readonly string[];
  litAt: readonly number[];
  /** Marcador chega em QUI. */
  thuAt?: number;
  /** QUI falha (✕). */
  failAt?: number;
}> = ({ dark, days, litAt, thuAt, failAt }) => {
  const f = useG();
  const base = dark ? "rgba(245,245,245,0.18)" : "rgba(10,10,10,0.14)";
  const txtOff = dark ? "rgba(245,245,245,0.35)" : "rgba(10,10,10,0.32)";
  const txtOn = dark ? C.white : C.black;
  // progresso da linha dourada (em "nós")
  let reach = 0;
  litAt.forEach((t, i) => {
    reach = Math.max(reach, i * prog(f, t - 0.25, t + 0.1) + (i > 0 ? 0 : 0));
  });
  if (thuAt !== undefined) reach = Math.max(reach, 2 + prog(f, thuAt - 0.4, thuAt));
  const lineEnd = X0 + reach * STEP;
  return (
    <svg width={1920} height={300} style={{ position: "absolute", left: 0, top: TL_Y - 150 }}>
      <line x1={X0} y1={150} x2={X0 + STEP * (days.length - 1)} y2={150} stroke={base} strokeWidth={6} strokeLinecap="round" />
      <line x1={X0} y1={150} x2={lineEnd} y2={150} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
      {days.map((d, i) => {
        const cx = X0 + i * STEP;
        const lt = litAt[i];
        const on = lt !== undefined ? enter(f, lt) : 0;
        const isThu = i === 3 && thuAt !== undefined;
        const thu = isThu ? enter(f, thuAt) : 0;
        const failed = isThu && failAt !== undefined && f >= s2f(failAt);
        const fail = failed && failAt !== undefined ? enter(f, failAt) : 0;
        const pulse = isThu && !failed && f >= s2f(thuAt ?? 0) ? 1 + 0.06 * Math.sin(f / 5) : 1;
        const breathe = 1 + 0.02 * Math.sin((f + i * 20) / 22);
        const r = (NODE / 2) * (on > 0 ? 0.8 + 0.2 * on : 1) * breathe * pulse;
        return (
          <g key={d}>
            {/* anel de pulso no marcador da quinta (fica no próprio nó, não cruza texto) */}
            {isThu && !failed && thu > 0 && (
              <circle cx={cx} cy={150} r={NODE / 2 + 8 + ((f % 30) / 30) * 26} fill="none" stroke={C.white} strokeWidth={3} opacity={(1 - (f % 30) / 30) * 0.5 * thu} />
            )}
            <circle
              cx={cx}
              cy={150}
              r={r}
              fill={on > 0 ? C.gold : dark ? C.black : C.white}
              stroke={on > 0 ? C.gold : isThu && thu > 0 ? C.white : base}
              strokeWidth={5}
            />
            {on > 0 && (
              <path
                d={`M${cx - 20} ${150} L${cx - 6} ${164} L${cx + 22} ${136}`}
                fill="none"
                stroke={C.black}
                strokeWidth={8}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={70}
                strokeDashoffset={70 * (1 - on)}
              />
            )}
            {failed && (
              <g stroke={C.white} strokeWidth={8} strokeLinecap="round" opacity={fail}>
                <line x1={cx - 18 * fail} y1={150 - 18 * fail} x2={cx + 18 * fail} y2={150 + 18 * fail} />
                <line x1={cx + 18 * fail} y1={150 - 18 * fail} x2={cx - 18 * fail} y2={150 + 18 * fail} />
              </g>
            )}
            <text
              x={cx}
              y={150 + NODE / 2 + 30 + S_SIZE * 0.8}
              textAnchor="middle"
              fontFamily={FONT}
              fontWeight={700}
              fontSize={S_SIZE}
              letterSpacing="0.06em"
              fill={on > 0 || (isThu && thu > 0) ? txtOn : txtOff}
            >
              {d}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Barra de energia                                                    */
/* ------------------------------------------------------------------ */

export const EnergyBar: React.FC<{ value: number; dark: boolean; top: number; flicker?: boolean }> = ({
  value,
  dark,
  top,
  flicker,
}) => {
  const f = useG();
  const txt = dark ? C.white : C.black;
  const track = dark ? "rgba(245,245,245,0.12)" : "rgba(10,10,10,0.1)";
  const v = Math.max(0, Math.min(1, value));
  const shimmer = ((f % 60) / 60) * 1.4 - 0.2;
  return (
    <div
      style={{
        position: "absolute",
        left: X0 - NODE / 2,
        width: STEP * 4 + NODE,
        top,
        display: "flex",
        alignItems: "center",
        gap: 40,
        transform: `translateY(${float(f, 3, 140, 40)}px)`,
      }}
    >
      <div style={{ ...supportStyle(txt), whiteSpace: "nowrap" }}>ENERGIA</div>
      <div style={{ position: "relative", flex: 1, height: 40, borderRadius: 20, background: track, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: `${v * 100}%`,
            borderRadius: 20,
            background: C.gold,
            overflow: "hidden",
            opacity: flicker ? 0.55 + 0.45 * Math.abs(Math.sin(f / 2)) : 1,
          }}
        >
          {/* brilho percorrendo apenas a parte preenchida */}
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              width: "18%",
              left: `${shimmer * 100}%`,
              background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.4), rgba(255,255,255,0))",
            }}
          />
        </div>
      </div>
      <div style={{ ...supportStyle(txt), width: 150, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {Math.round(v * 100)}%
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Cérebro minimalista                                                 */
/* ------------------------------------------------------------------ */

export const Brain: React.FC<{ alertAt: number; size: number }> = ({ alertAt, size }) => {
  const f = useG();
  const alert = f >= s2f(alertAt);
  const a = alert ? enter(f, alertAt) : 0;
  const stroke = alert ? C.gold : C.white;
  const breathe = 1 + (alert ? 0.035 * Math.sin(f / 3.2) : 0.015 * Math.sin(f / 20));
  const sc = size / 400;
  const rings = alert ? [0, 1, 2] : [];
  return (
    <svg width={size + 240} height={size + 240} viewBox={`-120 -120 ${size + 240} ${size + 240}`}>
      {rings.map((k) => {
        const ph = ((f - s2f(alertAt) + k * 15) % 45) / 45;
        return (
          <circle
            key={k}
            cx={size / 2}
            cy={size / 2}
            r={size * 0.46 + ph * 110}
            fill="none"
            stroke={C.gold}
            strokeWidth={4}
            opacity={(1 - ph) * 0.55 * a}
          />
        );
      })}
      <g transform={`translate(${size / 2} ${size / 2}) scale(${breathe * sc}) translate(-200 -180)`}>
        <g fill="none" stroke={stroke} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round">
          <path d="M200 40 C150 15 90 35 82 92 C30 104 18 168 52 196 C22 240 56 300 118 298 C138 334 186 336 200 306 Z" />
          <path d="M200 40 C250 15 310 35 318 92 C370 104 382 168 348 196 C378 240 344 300 282 298 C262 334 214 336 200 306 Z" />
          <path d="M122 112 C152 98 166 140 142 164" />
          <path d="M98 214 C132 192 166 224 150 256" />
          <path d="M278 112 C248 98 234 140 258 164" />
          <path d="M302 214 C268 192 234 224 250 256" />
        </g>
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Gráfico de pico abrupto 0% → 100%                                   */
/* ------------------------------------------------------------------ */

export const SpikeChart: React.FC<{ drawFrom: number; spikeAt: number; width: number; height: number }> = ({
  drawFrom,
  spikeAt,
  width,
  height,
}) => {
  const f = useG();
  const axisX = 150; // espaço para os rótulos 100% / 0% à esquerda do eixo
  const top = 30;
  const bottom = height - 30;
  const xSpike = axisX + (width - axisX) * 0.55;
  const flat = prog(f, drawFrom, spikeAt - 0.1); // linha plana até o pico
  const up = interpolate(f, [s2f(spikeAt), s2f(spikeAt) + 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const after = prog(f, spikeAt + 0.15, spikeAt + 1.2);
  const xFlat = axisX + 10 + (xSpike - axisX - 10) * flat;
  const yUp = bottom - (bottom - top) * up;
  const xAfter = xSpike + (width - 10 - xSpike) * after;
  let d = `M${axisX + 10} ${bottom} L${xFlat} ${bottom}`;
  if (up > 0) d += ` L${xSpike} ${yUp}`;
  if (after > 0) d += ` L${xAfter} ${top}`;
  const lbl = { fontFamily: FONT, fontWeight: 700, fontSize: S_SIZE, letterSpacing: "0.04em" } as const;
  return (
    <svg width={width} height={height}>
      <line x1={axisX} y1={top - 10} x2={axisX} y2={bottom} stroke="rgba(245,245,245,0.3)" strokeWidth={4} />
      <line x1={axisX} y1={bottom} x2={width} y2={bottom} stroke="rgba(245,245,245,0.3)" strokeWidth={4} />
      <line x1={axisX} y1={top} x2={width} y2={top} stroke="rgba(245,245,245,0.12)" strokeWidth={3} strokeDasharray="10 14" />
      <text x={axisX - 28} y={top + 15} textAnchor="end" fill="rgba(245,245,245,0.6)" {...lbl}>
        100%
      </text>
      <text x={axisX - 28} y={bottom + 15} textAnchor="end" fill="rgba(245,245,245,0.6)" {...lbl}>
        0%
      </text>
      <path d={d} fill="none" stroke={up > 0 ? C.gold : C.white} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      {up > 0 && (
        <circle cx={after > 0 ? xAfter : xSpike} cy={after > 0 ? top : yUp} r={14 + 3 * Math.sin(f / 4)} fill={C.gold} />
      )}
    </svg>
  );
};

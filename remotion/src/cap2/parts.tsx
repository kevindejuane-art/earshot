import React from "react";
import { Easing, interpolate, random } from "remotion";
import { s2f } from "../anim";
import { C, FONT, S_SIZE } from "../theme";
import { useG } from "../ui";

/** Valor que salta de degrau em degrau (cada salto com Easing.out(cubic) em `dur` segundos). */
export const stepValue = (f: number, steps: readonly { t: number; v: number }[], dur = 0.45) => {
  let v: number = steps[0].v;
  for (let i = 1; i < steps.length; i++) {
    const a = s2f(steps[i].t);
    if (f < a) break;
    v = interpolate(f, [a, a + dur * 30], [steps[i - 1].v, steps[i].v], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
  }
  return v;
};

/* ------------------------------------------------------------------ */
/* Termômetro vertical (-10 → +2)                                      */
/* ------------------------------------------------------------------ */

export const THERMO_W = 300;
export const THERMO_H = 640;

export const Thermometer: React.FC<{ temp: number; ink: string; mercury: string; faint: string }> = ({
  temp,
  ink,
  mercury,
  faint,
}) => {
  const f = useG();
  const cx = 190;
  const yOf = (v: number) => 500 - ((v + 10) / 12) * 460;
  const top = yOf(temp);
  const glow = 0.5 + 0.5 * Math.sin(f / 8);
  return (
    <svg width={THERMO_W} height={THERMO_H}>
      {/* escala: marcas à direita, números à esquerda (fora do tubo) */}
      {new Array(13).fill(0).map((_, i) => {
        const v = -10 + i;
        const major = v === -10 || v === -5 || v === 0;
        return (
          <line
            key={v}
            x1={cx + 46}
            x2={cx + 46 + (major ? 34 : 18)}
            y1={yOf(v)}
            y2={yOf(v)}
            stroke={major ? ink : faint}
            strokeWidth={major ? 5 : 3}
            strokeLinecap="round"
          />
        );
      })}
      {[-10, -5, 0].map((v) => (
        <text
          key={v}
          x={cx - 82}
          y={yOf(v) + 15}
          textAnchor="end"
          fontFamily={FONT}
          fontWeight={700}
          fontSize={S_SIZE}
          fill={faint}
        >
          {v}
        </text>
      ))}
      {/* tubo + bulbo */}
      <rect x={cx - 34} y={22} width={68} height={520} rx={34} fill="none" stroke={ink} strokeWidth={6} />
      <circle cx={cx} cy={572} r={58} fill={mercury} stroke={ink} strokeWidth={6} />
      <rect x={cx - 16} y={top} width={32} height={572 - top} rx={16} fill={mercury} />
      <circle cx={cx} cy={top} r={16 + glow * 3} fill={mercury} />
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Bloco de gelo (intacto → treme → derrete numa poça)                 */
/* ------------------------------------------------------------------ */

export const ICE_W = 640;
export const ICE_H = 600;

export const IceBlock: React.FC<{ melt: number; tremble: number; outline?: string }> = ({ melt, tremble, outline }) => {
  const f = useG();
  const m = Math.max(0, Math.min(1, melt));
  const base = 470; // linha do chão
  const size = 320;
  const depth = 70;
  const h = size * (1 - m) * (1 - 0.1 * m);
  const x0 = (ICE_W - size - depth) / 2;
  const jitter = tremble * Math.sin(f * 2.3) * 3;
  const r = 18 + 60 * m;
  const st = outline ?? "none";
  const sw = outline ? 5 : 0;
  const blockO = interpolate(m, [0.85, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const puddleRx = 70 + 230 * m;
  const puddleRy = 12 + 22 * m;
  const pcx = x0 + (size + depth) / 2;
  const ripple = ((f % 45) / 45);
  const bob = Math.sin(f / 22) * 4 * (1 - m);
  return (
    <svg width={ICE_W} height={ICE_H}>
      {/* poça (cresce enquanto o bloco derrete) */}
      {m > 0 && (
        <>
          <ellipse cx={pcx} cy={base + 30} rx={puddleRx} ry={puddleRy} fill={C.white} fillOpacity={0.9} stroke={st} strokeWidth={sw} />
          {m > 0.95 && (
            <ellipse
              cx={pcx}
              cy={base + 30}
              rx={puddleRx * (0.3 + 0.6 * ripple)}
              ry={puddleRy * (0.3 + 0.6 * ripple)}
              fill="none"
              stroke={outline ?? C.black}
              strokeOpacity={0.35 * (1 - ripple)}
              strokeWidth={3}
            />
          )}
        </>
      )}
      {/* sombra no chão enquanto está sólido */}
      {m === 0 && <ellipse cx={pcx} cy={base + 30} rx={210} ry={16} fill={outline ? C.black : C.white} opacity={0.12} />}
      {h > 2 && (
        <g transform={`translate(${jitter} ${bob})`} opacity={blockO}>
          {/* face superior */}
          <path
            d={`M${x0} ${base - h} L${x0 + depth} ${base - h - depth * (1 - m)} L${x0 + size + depth} ${base - h - depth * (1 - m)} L${x0 + size} ${base - h} Z`}
            fill={C.white}
            stroke={st}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* face lateral */}
          <path
            d={`M${x0 + size} ${base - h} L${x0 + size + depth} ${base - h - depth * (1 - m)} L${x0 + size + depth} ${base - depth * (1 - m)} L${x0 + size} ${base} Z`}
            fill={C.white}
            fillOpacity={0.55}
            stroke={st}
            strokeWidth={sw}
            strokeLinejoin="round"
          />
          {/* face frontal */}
          <rect x={x0} y={base - h} width={size} height={h} rx={Math.min(r, h / 2)} fill={C.white} fillOpacity={0.85} stroke={st} strokeWidth={sw} />
          {/* reflexos */}
          {h > 80 && (
            <g stroke={outline ? C.black : C.black} strokeOpacity={0.14} strokeWidth={8} strokeLinecap="round">
              <line x1={x0 + 44} y1={base - h + 50} x2={x0 + 44} y2={base - h + Math.min(170, h - 30)} />
              <line x1={x0 + 74} y1={base - h + 50} x2={x0 + 74} y2={base - h + Math.min(100, h - 30)} />
            </g>
          )}
        </g>
      )}
      {/* gotas escorrendo durante o derretimento */}
      {m > 0.05 &&
        m < 0.98 &&
        [0, 1, 2, 3].map((k) => {
          const ph = ((f + k * 9) % 24) / 24;
          const dx = x0 + 30 + random(`drop${k}`) * (size - 40);
          const dy = base - h * 0.4 + ph * (h * 0.4 + 26);
          return <circle key={k} cx={dx} cy={dy} r={8} fill={C.white} stroke={st} strokeWidth={sw ? 3 : 0} opacity={1 - ph * 0.4} />;
        })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Avião minimalista (aponta para a direita; gira pela tangente)       */
/* ------------------------------------------------------------------ */

export const Plane: React.FC<{ x: number; y: number; angle: number; color: string; scale?: number }> = ({
  x,
  y,
  angle,
  color,
  scale = 1,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <path
      d="M-34 -5 L8 -5 L-8 -30 L4 -30 L28 -5 L44 -5 Q54 0 44 5 L28 5 L4 30 L-8 30 L8 5 L-34 5 L-40 16 L-47 16 L-43 0 L-47 -16 L-40 -16 Z"
      fill={color}
    />
  </g>
);

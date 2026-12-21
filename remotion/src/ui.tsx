import React, { createContext, useContext } from "react";
import { AbsoluteFill, Sequence, interpolate, random, useCurrentFrame } from "remotion";
import { enter, exit, float, s2f, shake } from "./anim";
import { C, FONT, H, S_SIZE, W, titleStyle } from "./theme";

/** Frames de sobreposição entre cenas (a próxima cena faz fade por cima). */
export const OVERLAP = 6;

const OffsetCtx = createContext(0);

/** Frame global do capítulo, mesmo dentro de uma <Sequence>. */
export const useG = () => useCurrentFrame() + useContext(OffsetCtx);

export const Scene: React.FC<{
  from: number;
  to: number;
  bg: string;
  fadeIn?: boolean;
  children: React.ReactNode;
}> = ({ from, to, bg, fadeIn = true, children }) => {
  const start = s2f(from);
  const dur = s2f(to) - start + OVERLAP;
  return (
    <Sequence from={start} durationInFrames={dur} name={`cena ${from}s`}>
      <OffsetCtx.Provider value={start}>
        <SceneBody bg={bg} fadeIn={fadeIn}>
          {children}
        </SceneBody>
      </OffsetCtx.Provider>
    </Sequence>
  );
};

const SceneBody: React.FC<{ bg: string; fadeIn: boolean; children: React.ReactNode }> = ({
  bg,
  fadeIn,
  children,
}) => {
  const frame = useCurrentFrame();
  const o = fadeIn ? interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp" }) : 1;
  const dark = bg === C.black;
  return (
    <AbsoluteFill style={{ backgroundColor: bg, opacity: o }}>
      <Particles color={dark ? C.white : C.black} opacity={dark ? 0.07 : 0.06} />
      {dark && (
        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at center, rgba(255,255,255,0.035) 0%, rgba(0,0,0,0) 60%)",
          }}
        />
      )}
      {children}
    </AbsoluteFill>
  );
};

/** Partículas ambientais muito sutis, sempre ATRÁS do conteúdo. */
const Particles: React.FC<{ color: string; opacity: number }> = ({ color, opacity }) => {
  const f = useG();
  return (
    <AbsoluteFill>
      <svg width={W} height={H}>
        {new Array(26).fill(0).map((_, i) => {
          const x0 = random(`px${i}`) * W;
          const y0 = random(`py${i}`) * H;
          const sp = 0.15 + random(`ps${i}`) * 0.35;
          const r = 2 + random(`pr${i}`) * 3;
          const y = (((y0 - f * sp) % H) + H) % H;
          const x = x0 + float(f, 14, 240 + i * 9, i * 31);
          return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={opacity} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

type From = "up" | "down" | "left" | "right" | "scale";

/**
 * Entrada com spring, saída com Easing.out(cubic) e micro-float contínuo.
 * Não renderiza nada fora da sua janela [at, until), o que evita sobreposições em trocas.
 */
export const Reveal: React.FC<{
  at: number;
  until?: number;
  from?: From;
  dist?: number;
  floatAmp?: number;
  phase?: number;
  /** Em fluxo (flex): reserva o espaço desde o início para nada "pular" de lugar. */
  inline?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at, until, from = "up", dist = 50, floatAmp = 4, phase = 0, inline, style, children }) => {
  const f = useG();
  const hidden = f < s2f(at) || (until !== undefined && f >= s2f(until));
  if (hidden && !inline) return null;
  if (hidden) return <div style={{ position: "relative", ...style, opacity: 0 }}>{children}</div>;
  const p = enter(f, at);
  const o = until !== undefined ? exit(f, until) : 1;
  const d = (1 - p) * dist;
  const fl = float(f, floatAmp, 150, phase);
  let t = `translateY(${fl}px)`;
  if (from === "up") t += ` translateY(${d}px)`;
  if (from === "down") t += ` translateY(${-d}px)`;
  if (from === "left") t += ` translateX(${-d}px)`;
  if (from === "right") t += ` translateX(${d}px)`;
  if (from === "scale") t += ` scale(${0.85 + 0.15 * p})`;
  return (
    <div style={{ position: inline ? "relative" : "absolute", ...style, opacity: Math.min(p * 1.4, 1) * o, transform: t }}>
      {children}
    </div>
  );
};

/** Etiqueta de apoio (tamanho de fonte S). */
export const Chip: React.FC<{
  text: string;
  color: string;
  bg?: string;
  border?: string;
}> = ({ text, color, bg = "transparent", border }) => (
  <div
    style={{
      display: "inline-block",
      fontFamily: FONT,
      fontWeight: 700,
      fontSize: S_SIZE,
      letterSpacing: "0.04em",
      lineHeight: 1.2,
      color,
      background: bg,
      border: border ? `3px solid ${border}` : undefined,
      padding: "16px 32px",
      borderRadius: 18,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** Centraliza horizontalmente dentro da área útil (120px de margem lateral). */
export const centerRow: React.CSSProperties = {
  left: 120,
  width: W - 240,
  display: "flex",
  justifyContent: "center",
  textAlign: "center",
};

/** Cor da paleta com transparência (branco ou preto). */
export const dim = (c: string, a: number) => (c === C.white ? `rgba(245,245,245,${a})` : `rgba(10,10,10,${a})`);

/** Título centralizado na zona superior (top 110). */
export const TopTitle: React.FC<{ at: number; until?: number; color: string; top?: number; children: React.ReactNode }> = ({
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

/** Micro screen-shake só nos impactos. */
export const Shaker: React.FC<{ times: number[]; amp?: number; children: React.ReactNode }> = ({ times, amp, children }) => {
  const f = useG();
  const s = shake(f, times, amp);
  return <AbsoluteFill style={{ transform: `translate(${s.x}px, ${s.y}px)` }}>{children}</AbsoluteFill>;
};

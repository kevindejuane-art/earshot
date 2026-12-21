import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

/** Segundos → frame (30 FPS). */
export const s2f = (s: number) => Math.round(s * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Entrada com spring calibrado (sem overshoot exagerado). */
export const enter = (f: number, at: number, delay = 0) =>
  spring({
    frame: f - s2f(at) - delay,
    fps: FPS,
    config: { damping: 16, stiffness: 170, mass: 0.75 },
  });

/** Saída suave que termina exatamente em `until` (1 → 0). */
export const exit = (f: number, until: number, dur = 9) =>
  interpolate(f, [s2f(until) - dur, s2f(until)], [1, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

/** Progresso 0 → 1 entre dois instantes (em segundos), com Easing.out(cubic). */
export const prog = (f: number, a: number, b: number) =>
  interpolate(f, [s2f(a), s2f(b)], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

/** Micro-movimento contínuo. */
export const float = (f: number, amp = 5, period = 120, phase = 0) =>
  Math.sin(((f + phase) / period) * Math.PI * 2) * amp;

/** Micro screen-shake amortecido, somado para vários impactos. */
export const shake = (f: number, times: number[], amp = 12, dur = 16) => {
  let x = 0;
  let y = 0;
  for (const t of times) {
    const d = f - s2f(t);
    if (d < 0 || d > dur) continue;
    const k = amp * (1 - d / dur) ** 2;
    x += Math.sin(d * 2.9) * k;
    y += Math.cos(d * 3.7) * k * 0.7;
  }
  return { x, y };
};

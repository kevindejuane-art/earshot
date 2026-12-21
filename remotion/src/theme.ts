import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily } = loadFont("normal", {
  weights: ["700", "900"],
  subsets: ["latin", "latin-ext"],
});

/** Paleta fixa do canal. */
export const C = {
  black: "#0A0A0A",
  white: "#F5F5F5",
  gold: "#F5B301",
} as const;

export const FPS = 30;
export const W = 1920;
export const H = 1080;

/** Margens 16:9: laterais 120px, superior/inferior 90px. */
export const MX = 120;
export const MY = 90;

/** Duas colunas: esquerda 120→860, direita 940→1800 (80px de respiro no meio). */
export const COL_L = { left: MX, width: 740 } as const;
export const COL_R = { left: 940, width: 860 } as const;

/** Apenas 2 tamanhos de fonte em todo o capítulo (título e apoio). */
export const T_SIZE = 96;
export const S_SIZE = 44;

export const FONT = fontFamily;

export const titleStyle = (color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontWeight: 900,
  fontSize: T_SIZE,
  lineHeight: 1.04,
  letterSpacing: "-0.02em",
  color,
  margin: 0,
  whiteSpace: "pre-line",
});

export const supportStyle = (color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontWeight: 700,
  fontSize: S_SIZE,
  lineHeight: 1.2,
  letterSpacing: "0.04em",
  color,
  margin: 0,
  whiteSpace: "pre-line",
});

import React from "react";
import { enter, float, s2f } from "../anim";
import { C, FONT, S_SIZE } from "../theme";
import { useG } from "../ui";

const lbl = { fontFamily: FONT, fontWeight: 700, fontSize: S_SIZE, letterSpacing: "0.04em" } as const;

/** Checkmark desenhado (centro cx, cy; tamanho s). */
export const Check: React.FC<{ cx: number; cy: number; s: number; color: string; p: number; w?: number }> = ({ cx, cy, s, color, p, w = 8 }) => (
  <path
    d={`M${cx - s * 0.36} ${cy + s * 0.02} L${cx - s * 0.1} ${cy + s * 0.28} L${cx + s * 0.4} ${cy - s * 0.3}`}
    fill="none"
    stroke={color}
    strokeWidth={w}
    strokeLinecap="round"
    strokeLinejoin="round"
    pathLength={1}
    strokeDasharray={1}
    strokeDashoffset={1 - p}
  />
);

/* ------------------------------------------------------------------ */
/* Régua vertical PISO × TETO (Regra 1)                                */
/* ------------------------------------------------------------------ */

export const PISO = 0.15;
export const TETO = 0.95;

export const FloorCeiling: React.FC<{ value: number; floorAt: number; ceilAt: number }> = ({ value, floorAt, ceilAt }) => {
  const f = useG();
  const top = 20;
  const bot = 600;
  const yOf = (v: number) => bot - v * (bot - top);
  const fl = enter(f, floorAt);
  const ce = enter(f, ceilAt);
  const onFloor = Math.abs(value - PISO) < 0.02;
  return (
    <svg width={860} height={640}>
      <rect x={60} y={top} width={120} height={bot - top} rx={24} fill={C.black} fillOpacity={0.06} stroke={C.black} strokeOpacity={0.2} strokeWidth={4} />
      <rect x={72} y={yOf(value)} width={96} height={Math.max(0, bot - 12 - yOf(value))} rx={16} fill={onFloor ? C.gold : C.black} fillOpacity={onFloor ? 1 : 0.85} />
      {/* teto */}
      <g opacity={ce}>
        <line x1={36} x2={204} y1={yOf(TETO)} y2={yOf(TETO)} stroke={C.black} strokeWidth={6} strokeDasharray="14 10" />
        <text x={240} y={yOf(TETO) + 15} fill={C.black} {...lbl}>
          TETO (1H30)
        </text>
      </g>
      {/* piso */}
      <g opacity={fl}>
        <rect x={30} y={yOf(PISO) - 8} width={180} height={16} rx={8} fill={C.gold} />
        <text x={240} y={yOf(PISO) + 15} fill={C.black} {...lbl}>
          PISO
        </text>
      </g>
    </svg>
  );
};

/** Duas barras: DIA BOM (acima do piso) e DIA RUIM (exatamente no piso). */
export const GoodBadDay: React.FC<{ good: number; bad: number }> = ({ good, bad }) => {
  const top = 20;
  const bot = 500;
  const yOf = (v: number) => bot - v * (bot - top);
  const bar = (x: number, v: number, color: string) => (
    <g>
      <rect x={x} y={top} width={140} height={bot - top} rx={24} fill={C.black} fillOpacity={0.06} stroke={C.black} strokeOpacity={0.2} strokeWidth={4} />
      <rect x={x + 12} y={yOf(v)} width={116} height={Math.max(0, bot - 12 - yOf(v))} rx={16} fill={color} />
    </g>
  );
  return (
    <svg width={860} height={640}>
      {bar(60, good, C.black)}
      {bar(320, bad, C.gold)}
      <line x1={30} x2={500} y1={yOf(PISO)} y2={yOf(PISO)} stroke={C.gold} strokeWidth={8} strokeDasharray="16 10" strokeLinecap="round" />
      <text x={530} y={yOf(PISO) + 15} fill={C.black} {...lbl}>
        PISO
      </text>
      <text x={130} y={575} textAnchor="middle" fill={C.black} {...lbl}>
        DIA BOM
      </text>
      <text x={390} y={575} textAnchor="middle" fill={C.black} {...lbl}>
        DIA RUIM
      </text>
    </svg>
  );
};

/** Corrente de dias (círculos ligados) — usada na Regra 1 e no fechamento. */
export const DayChain: React.FC<{
  n: number;
  size: number;
  gap: number;
  checkAt: (i: number) => number;
  ink: string;
  fill: string;
  checkColor: string;
  linkColor: string;
}> = ({ n, size, gap, checkAt, ink, fill, checkColor, linkColor }) => {
  const f = useG();
  const w = n * size + (n - 1) * gap;
  const r = size / 2;
  return (
    <svg width={w + 20} height={size + 20} style={{ overflow: "visible" }}>
      {new Array(n - 1).fill(0).map((_, i) => {
        const a = enter(f, checkAt(i + 1));
        const x1 = 10 + i * (size + gap) + size;
        return <line key={`l${i}`} x1={x1 - 4} x2={x1 - 4 + (gap + 8) * a} y1={10 + r} y2={10 + r} stroke={linkColor} strokeWidth={12} strokeLinecap="round" />;
      })}
      {new Array(n).fill(0).map((_, i) => {
        const at = checkAt(i);
        const p = enter(f, at);
        const on = f >= s2f(at);
        const cx = 10 + i * (size + gap) + r;
        return (
          <g key={i} transform={`translate(0 ${float(f, 2, 80, i * 11)})`}>
            <circle cx={cx} cy={10 + r} r={r - 4} fill={on ? fill : "none"} stroke={ink} strokeOpacity={on ? 1 : 0.3} strokeWidth={6} />
            {on && <Check cx={cx} cy={10 + r} s={size * 0.55} color={checkColor} p={p} w={size * 0.09} />}
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Despertador (Regra 2)                                               */
/* ------------------------------------------------------------------ */

export const AlarmClock: React.FC<{ ringFrom: number; pressAt: number }> = ({ ringFrom, pressAt }) => {
  const f = useG();
  const ringing = f >= s2f(ringFrom) && f < s2f(pressAt);
  const pressed = f >= s2f(pressAt);
  const rot = ringing ? Math.sin(f * 1.7) * 7 : float(f, 1.5, 90);
  const btn = pressed ? 14 * Math.min(1, (f - s2f(pressAt)) / 4) : 0;
  const ink = C.white;
  return (
    <svg width={440} height={460}>
      <g transform={`rotate(${rot} 220 250)`}>
        {/* botão soneca */}
        <rect x={180} y={44 + btn} width={80} height={34} rx={10} fill={pressed ? C.gold : ink} />
        {/* sinos */}
        <path d="M78 120 A70 70 0 0 1 170 62" fill="none" stroke={ink} strokeWidth={16} strokeLinecap="round" />
        <path d="M362 120 A70 70 0 0 0 270 62" fill="none" stroke={ink} strokeWidth={16} strokeLinecap="round" />
        {/* corpo */}
        <circle cx={220} cy={250} r={150} fill="none" stroke={ink} strokeWidth={14} />
        {/* ponteiros */}
        <line x1={220} y1={250} x2={220} y2={160} stroke={ink} strokeWidth={12} strokeLinecap="round" />
        <line x1={220} y1={250} x2={285} y2={250} stroke={pressed ? C.gold : ink} strokeWidth={12} strokeLinecap="round" />
        <circle cx={220} cy={250} r={12} fill={ink} />
        {/* pés */}
        <line x1={120} y1={370} x2={92} y2={420} stroke={ink} strokeWidth={14} strokeLinecap="round" />
        <line x1={320} y1={370} x2={348} y2={420} stroke={ink} strokeWidth={14} strokeLinecap="round" />
      </g>
      {/* ondas de toque, fora do corpo do relógio */}
      {ringing &&
        [0, 1].map((k) => {
          const ph = ((f + k * 6) % 12) / 12;
          return (
            <g key={k} stroke={C.gold} strokeWidth={8} strokeLinecap="round" opacity={1 - ph} fill="none">
              <path d={`M${40 - ph * 20} ${70 - ph * 10} l-24 -24`} />
              <path d={`M${400 + ph * 20} ${70 - ph * 10} l24 -24`} />
            </g>
          );
        })}
    </svg>
  );
};

/** Bateria horizontal de autoconfiança. */
export const Battery: React.FC<{ value: number; flicker: boolean }> = ({ value, flicker }) => {
  const f = useG();
  const v = Math.max(0, Math.min(1, value));
  const inner = 560;
  return (
    <svg width={680} height={240}>
      <rect x={6} y={6} width={600} height={228} rx={34} fill="none" stroke={C.white} strokeWidth={10} />
      <rect x={614} y={80} width={40} height={80} rx={12} fill={C.white} />
      <rect
        x={26}
        y={26}
        width={inner * v}
        height={188}
        rx={20}
        fill={C.gold}
        opacity={flicker ? 0.6 + 0.4 * Math.abs(Math.sin(f / 3)) : 1}
      />
    </svg>
  );
};

/** Folha de papel do "plano perfeito". */
export const PaperSheet: React.FC<{ faded: number }> = ({ faded }) => (
  <svg width={380} height={470}>
    <g opacity={1 - 0.7 * faded}>
      <path d="M20 20 L280 20 L360 100 L360 450 L20 450 Z" fill={C.white} />
      <path d="M280 20 L280 100 L360 100" fill={C.black} fillOpacity={0.12} />
      {[150, 200, 250, 300, 350, 400].map((y, i) => (
        <rect key={y} x={60} y={y} width={i % 2 === 0 ? 260 : 200} height={14} rx={7} fill={C.black} fillOpacity={0.18} />
      ))}
      <rect x={60} y={60} width={160} height={22} rx={11} fill={C.black} fillOpacity={0.3} />
    </g>
  </svg>
);

/** Bloco do passo cumprido. */
export const StepBlock: React.FC<{ doneAt: number }> = ({ doneAt }) => {
  const f = useG();
  const done = f >= s2f(doneAt);
  const p = enter(f, doneAt);
  const pulse = done ? 1 + 0.03 * Math.sin(f / 7) : 1;
  return (
    <svg width={380} height={380}>
      <g transform={`translate(190 190) scale(${pulse}) translate(-190 -190)`}>
        <rect x={40} y={40} width={300} height={300} rx={44} fill={done ? C.gold : "none"} fillOpacity={done ? p : 0} stroke={done ? C.gold : C.white} strokeWidth={10} />
        {done && <Check cx={190} cy={190} s={200} color={C.black} p={p} w={26} />}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Calendário (Regra 3)                                                */
/* ------------------------------------------------------------------ */

export const Calendar: React.FC<{
  days: number;
  checkAt: (i: number) => number;
  ink: string;
  accent: string;
  cell?: number;
}> = ({ days, checkAt, ink, accent, cell = 80 }) => {
  const f = useG();
  const gap = 16;
  const cols = 7;
  const rows = Math.ceil(days / cols);
  const w = cols * cell + (cols - 1) * gap;
  const hh = 70;
  return (
    <svg width={w + 40} height={hh + rows * cell + (rows - 1) * gap + 60}>
      <rect x={4} y={24} width={w + 32} height={hh + rows * cell + (rows - 1) * gap + 30} rx={28} fill="none" stroke={ink} strokeOpacity={0.25} strokeWidth={4} />
      <path d={`M4 ${24 + 28} A28 28 0 0 1 32 24 L${w + 8} 24 A28 28 0 0 1 ${w + 36} ${24 + 28} L${w + 36} ${hh + 14} L4 ${hh + 14} Z`} fill={ink} fillOpacity={0.9} />
      {[0.25, 0.75].map((k) => (
        <rect key={k} x={20 + w * k - 8} y={6} width={16} height={40} rx={8} fill={accent} />
      ))}
      {new Array(days).fill(0).map((_, i) => {
        const cx = 20 + (i % cols) * (cell + gap);
        const cy = hh + 34 + Math.floor(i / cols) * (cell + gap);
        const at = checkAt(i);
        const on = f >= s2f(at);
        const p = enter(f, at);
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={cell} height={cell} rx={14} fill={on ? accent : "none"} fillOpacity={on ? Math.min(1, p * 1.5) : 0} stroke={ink} strokeOpacity={on ? 0 : 0.2} strokeWidth={3} />
            {on && <Check cx={cx + cell / 2} cy={cy + cell / 2} s={cell * 0.6} color={C.black} p={p} w={cell * 0.1} />}
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ */
/* Ícones: balança, conta, números                                     */
/* ------------------------------------------------------------------ */

export const IconScale: React.FC<{ c: string }> = ({ c }) => (
  <svg width={110} height={110} viewBox="0 0 110 110" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    <rect x={14} y={14} width={82} height={82} rx={18} />
    <path d="M34 46 A24 24 0 0 1 76 46" />
    <line x1={55} y1={46} x2={64} y2={34} />
  </svg>
);

export const IconBank: React.FC<{ c: string }> = ({ c }) => (
  <svg width={110} height={110} viewBox="0 0 110 110" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 40 L55 14 L98 40 Z" />
    <line x1={28} y1={48} x2={28} y2={82} />
    <line x1={55} y1={48} x2={55} y2={82} />
    <line x1={82} y1={48} x2={82} y2={82} />
    <line x1={12} y1={94} x2={98} y2={94} />
  </svg>
);

export const IconNumbers: React.FC<{ c: string }> = ({ c }) => (
  <svg width={110} height={110} viewBox="0 0 110 110" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
    <line x1={14} y1={96} x2={96} y2={96} />
    <line x1={30} y1={80} x2={30} y2={60} />
    <line x1={55} y1={80} x2={55} y2={36} />
    <line x1={80} y1={80} x2={80} y2={16} />
  </svg>
);

/** Gráfico de resultado plano (quase nada muda). */
export const FlatResult: React.FC<{ progress: number }> = ({ progress }) => {
  const f = useG();
  const w = 760;
  const h = 360;
  const pts: string[] = [];
  const N = 80;
  for (let k = 0; k <= N * progress; k++) {
    const x = 20 + (k / N) * (w - 40);
    const y = h - 40 - 6 * Math.sin(k / 3 + f / 12) - k * 0.15;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return (
    <svg width={w} height={h}>
      <line x1={20} y1={20} x2={20} y2={h - 20} stroke={C.black} strokeOpacity={0.3} strokeWidth={4} />
      <line x1={20} y1={h - 20} x2={w - 20} y2={h - 20} stroke={C.black} strokeOpacity={0.3} strokeWidth={4} />
      {pts.length > 1 && <polyline points={pts.join(" ")} fill="none" stroke={C.black} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  );
};

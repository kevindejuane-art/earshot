import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { enter, float, prog, s2f } from "../anim";
import { C, COL_L, COL_R, FONT, S_SIZE, supportStyle, titleStyle } from "../theme";
import { Chip, Reveal, Scene, TopTitle, centerRow, dim, useG } from "../ui";
import { Check } from "../cap3/parts";
import { CAP4_FRAMES, EXCUSES, GRID_DAYS, OPTIONS, S, STEPS, T, gridAt, stepAt } from "./timing";

const END = CAP4_FRAMES / 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Etiqueta que é riscada com uma linha dourada limpa. */
const StruckTag: React.FC<{ label: string; strikeAt: number }> = ({ label, strikeAt }) => {
  const f = useG();
  const p = interpolate(f, [s2f(strikeAt), s2f(strikeAt) + 8], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div style={{ opacity: 1 - 0.55 * p }}>
        <Chip text={label} color={C.white} border={dim(C.white, 0.35)} />
      </div>
      <div
        style={{
          position: "absolute",
          left: -16,
          top: "50%",
          height: 8,
          marginTop: -4,
          width: `calc(${p * 100}% + ${32 * p}px)`,
          borderRadius: 4,
          background: C.gold,
        }}
      />
    </div>
  );
};

/* ================================================================== */
/* CENA 1 — eliminando desculpas (fundo escuro)                        */
/* ================================================================== */

export const Scene1: React.FC = () => (
  <Scene from={0} to={S.challenge} bg={C.black} fadeIn={false}>
    <TopTitle at={T.wholeLife} until={T.noNeed - 0.06} color={C.white}>
      TUDO DE UMA VEZ?
    </TopTitle>
    <Reveal at={0.6} until={T.noNeed - 0.06} from="scale" style={{ ...centerRow, top: 500 }}>
      <StruckTag label="MUDAR A VIDA INTEIRA" strikeAt={2.3} />
    </Reveal>

    <Reveal at={T.noNeed} until={S.challenge} from="scale" style={{ ...centerRow, top: 110 }}>
      <h1 style={titleStyle(C.white)}>
        VOCÊ <span style={{ color: C.gold }}>NÃO</span> PRECISA DISSO
      </h1>
    </Reveal>
    {EXCUSES.map((e, i) => (
      <Reveal key={e.label} at={e.t} until={S.challenge} from="left" phase={i * 30} style={{ ...centerRow, top: 380 + i * 160 }}>
        <StruckTag label={e.label} strikeAt={e.strike} />
      </Reveal>
    ))}
  </Scene>
);

/* ================================================================== */
/* CENA 2 — desafio dos 30 dias (fundo claro)                          */
/* ================================================================== */

const Grid30: React.FC = () => {
  const f = useG();
  const cols = 6;
  const cell = 96;
  const gap = 20;
  const w = cols * cell + (cols - 1) * gap;
  const h = 5 * cell + 4 * gap;
  return (
    <svg width={w + 8} height={h + 8}>
      {new Array(GRID_DAYS).fill(0).map((_, i) => {
        const x = 4 + (i % cols) * (cell + gap);
        const y = 4 + Math.floor(i / cols) * (cell + gap);
        const at = gridAt(i);
        const on = f >= s2f(at);
        const p = enter(f, at);
        const breathe = on ? 1 + 0.015 * Math.sin((f + i * 7) / 14) : 1;
        return (
          <g key={i} transform={`translate(${x + cell / 2} ${y + cell / 2}) scale(${breathe}) translate(${-x - cell / 2} ${-y - cell / 2})`}>
            <rect x={x} y={y} width={cell} height={cell} rx={18} fill={on ? C.gold : "none"} fillOpacity={on ? Math.min(1, p * 1.4) : 0} stroke={C.black} strokeOpacity={on ? 0 : 0.18} strokeWidth={4} />
            {on && <Check cx={x + cell / 2} cy={y + cell / 2} s={cell * 0.6} color={C.black} p={p} w={9} />}
          </g>
        );
      })}
    </svg>
  );
};

export const Scene2: React.FC = () => {
  const f = useG();
  const filled = [...Array(GRID_DAYS).keys()].filter((i) => f >= s2f(gridAt(i))).length;
  return (
    <Scene from={S.challenge} to={S.commit} bg={C.white}>
      <TopTitle at={T.oneThing - 0.1} until={T.thirty - 0.06} color={C.black}>
        UMA ÚNICA COISA
      </TopTitle>
      <TopTitle at={T.thirty} until={S.commit} color={C.black}>
        30 DIAS SEGUIDOS
      </TopTitle>

      {/* esquerda: o desafio em 3 linhas */}
      {[
        { t: T.habit, label: "1 HÁBITO PEQUENO", bg: C.gold },
        { t: T.today, label: "COMEÇANDO HOJE", bg: undefined },
        { t: T.noFail, label: "SEM FALHAR", bg: undefined },
      ].map((it, i) => (
        <Reveal key={it.label} at={it.t} until={S.commit} from="left" phase={i * 25} style={{ left: COL_L.left, top: 400 + i * 130 }}>
          <Chip text={it.label} color={C.black} bg={it.bg} border={it.bg ? undefined : C.black} />
        </Reveal>
      ))}
      <Reveal at={T.noFail + 0.2} until={S.commit} style={{ left: COL_L.left, top: 820 }}>
        <p style={{ ...supportStyle(dim(C.black, 0.6)), fontVariantNumeric: "tabular-nums" }}>DIA {filled}/30</p>
      </Reveal>

      {/* direita: grade 6 × 5 */}
      <Reveal at={11.4} until={S.commit} from="right" floatAmp={3} style={{ left: COL_R.left + (COL_R.width - 684) / 2, top: 340 }}>
        <Grid30 />
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 3 — escolha o seu +1º e escreva nos comentários (fundo escuro) */
/* ================================================================== */

const TYPED = "MEU COMPROMISSO:";

const CommentBox: React.FC = () => {
  const f = useG();
  const n = Math.floor(interpolate(f, [s2f(T.typeFrom), s2f(T.typeTo)], [0, TYPED.length], clamp));
  const posted = f >= s2f(T.words);
  const press = posted ? 1 - 0.06 * Math.max(0, 1 - (f - s2f(T.words)) / 6) : 1;
  const cursor = Math.floor(f / 15) % 2 === 0;
  return (
    <div
      style={{
        width: 1100,
        borderRadius: 32,
        border: `4px solid ${posted ? C.gold : dim(C.white, 0.3)}`,
        background: dim(C.white, 0.04),
        padding: "44px 52px",
        display: "flex",
        flexDirection: "column",
        gap: 44,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <svg width={84} height={84} style={{ flexShrink: 0 }}>
          <circle cx={42} cy={42} r={40} fill={C.gold} />
          <circle cx={42} cy={34} r={13} fill={C.black} />
          <path d="M18 70 A26 22 0 0 1 66 70" fill={C.black} />
        </svg>
        <p style={{ ...supportStyle(C.white), whiteSpace: "nowrap" }}>
          {TYPED.slice(0, n)}
          <span style={{ color: C.gold, opacity: !posted && cursor ? 1 : 0 }}>|</span>
          {posted && <span style={{ color: C.gold }}> +1º</span>}
        </p>
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <div style={{ transform: `scale(${press})` }}>
          <Chip text={posted ? "PUBLICADO" : "COMENTAR"} color={C.black} bg={C.gold} />
        </div>
      </div>
    </div>
  );
};

export const Scene3: React.FC = () => {
  const f = useG();
  const glow = f >= s2f(T.identity) ? 0.5 + 0.5 * Math.sin((f - s2f(T.identity)) / 5) : 0;
  const id = enter(f, T.identity);
  return (
    <Scene from={S.commit} to={S.climax} bg={C.black}>
      <TopTitle at={T.serious} until={T.choose - 0.06} color={C.white}>
        LEVE A SÉRIO
      </TopTitle>
      <TopTitle at={T.choose} until={T.write - 0.06} color={C.white}>
        ESCOLHA O SEU <span style={{ color: C.gold }}>+1º</span>
      </TopTitle>
      <TopTitle at={T.write} until={T.dayByDay - 0.06} color={C.white}>
        NOS COMENTÁRIOS
      </TopTitle>
      <TopTitle at={T.dayByDay} until={S.climax} color={C.white}>
        1 DIA DE CADA VEZ
      </TopTitle>

      {/* escolha: selo +1º à esquerda, 3 opções à direita */}
      <Reveal at={T.choose + 0.3} until={T.write - 0.1} from="scale" floatAmp={6} style={{ left: COL_L.left + (COL_L.width - 340) / 2, top: 360 }}>
        <div
          style={{
            width: 340,
            height: 340,
            borderRadius: 170,
            background: C.gold,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `rotate(${float(f, 3, 140)}deg)`,
          }}
        >
          <h1 style={titleStyle(C.black)}>+1º</h1>
        </div>
      </Reveal>
      <Reveal at={T.next30} until={T.write - 0.1} style={{ left: COL_L.left, width: COL_L.width, top: 760, display: "flex", justifyContent: "center" }}>
        <p style={supportStyle(dim(C.white, 0.7))}>PRÓXIMOS 30 DIAS</p>
      </Reveal>
      {OPTIONS.map((o, i) => (
        <Reveal key={o.label} at={o.t} until={T.write - 0.1} from="right" dist={80} phase={i * 25} style={{ left: COL_R.left, top: 400 + i * 140 }}>
          <Chip text={o.label} color={C.white} border={dim(C.white, 0.4)} />
        </Reveal>
      ))}

      {/* caixa de comentário sendo digitada */}
      <Reveal at={T.write + 0.1} until={36.3} from="up" floatAmp={3} style={{ left: (1920 - 1100) / 2, top: 360 }}>
        <CommentBox />
      </Reveal>

      {/* ideia → identidade */}
      <Reveal at={36.4} until={S.climax} from="left" style={{ left: COL_L.left, width: COL_L.width, top: 500, display: "flex", justifyContent: "flex-end" }}>
        <div style={{ opacity: 1 - 0.55 * id }}>
          <Chip text="IDEIA" color={C.white} border={dim(C.white, 0.35)} />
        </div>
      </Reveal>
      <Reveal at={37.9} until={S.climax} floatAmp={0} style={{ left: 880, top: 522 }}>
        <svg width={160} height={50}>
          <line x1={10} y1={25} x2={10 + 120 * enter(f, 37.9)} y2={25} stroke={C.gold} strokeWidth={8} strokeLinecap="round" />
          <path d="M120 8 L146 25 L120 42" fill="none" stroke={C.gold} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={enter(f, 37.9)} />
        </svg>
      </Reveal>
      <Reveal at={T.identity} until={S.climax} from="scale" style={{ left: 1080, top: 500 }}>
        <div style={{ boxShadow: `0 0 ${30 + 40 * glow}px rgba(245,179,1,${0.35 + 0.35 * glow})`, borderRadius: 18 }}>
          <Chip text="IDENTIDADE" color={C.black} bg={C.gold} />
        </div>
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 4 — clímax: repetir o simples, +1º TODO DIA. (amarelo)         */
/* ================================================================== */

const SX0 = 200;
const SX1 = 1720;
const SY0 = 900;
const SY1 = 340;

export const Scene4: React.FC = () => {
  const f = useG();
  const sw = (SX1 - SX0) / STEPS;
  const rise = (SY0 - SY1) / STEPS;
  // degraus: cada um "nasce" no seu tempo, em ritmo constante
  let d = `M${SX0} ${SY0}`;
  let lastX = SX0;
  let lastY = SY0;
  for (let i = 0; i < STEPS; i++) {
    const p = prog(f, stepAt(i), stepAt(i) + 0.35);
    if (p <= 0) break;
    const y = SY0 - (i + 1) * rise;
    const x = SX0 + i * sw;
    const up = Math.min(1, p * 2);
    const run = Math.max(0, p * 2 - 1);
    d += ` L${x} ${SY0 - i * rise - rise * up}`;
    if (run > 0) d += ` L${x + sw * run} ${y}`;
    lastX = run > 0 ? x + sw * run : x;
    lastY = SY0 - i * rise - rise * up;
  }
  // no clímax a escada desce e encolhe para a zona inferior, abrindo o centro para o título
  const shrink = interpolate(f, [s2f(T.final - 0.3), s2f(T.final + 0.4)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const scale = 1 - 0.55 * shrink;
  const punch = f >= s2f(T.final) ? 1 + 0.12 * (1 - enter(f, T.final)) : 1;
  return (
    <Scene from={S.climax} to={S.outro} bg={C.gold}>
      <TopTitle at={40.0} until={T.impossible - 0.06} color={C.black}>
        DISCIPLINA
      </TopTitle>
      <TopTitle at={T.impossible} until={T.simple - 0.06} color={C.black}>
        NÃO É O IMPOSSÍVEL
      </TopTitle>
      <TopTitle at={T.simple} until={T.nobody - 0.06} color={C.black}>
        É REPETIR O SIMPLES
      </TopTitle>
      <TopTitle at={T.nobody} until={T.noWill - 0.06} color={C.black}>
        QUANDO NINGUÉM OLHA
      </TopTitle>
      <TopTitle at={T.noWill} until={T.final - 0.3} color={C.black}>
        SEM VONTADE NENHUMA
      </TopTitle>

      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "50% 92%" }}>
        <svg width={1920} height={1080}>
          <path d={d} fill="none" stroke={C.black} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={lastX} cy={lastY - 26 + float(f, 4, 40)} r={20} fill={C.black} />
        </svg>
      </AbsoluteFill>

      {/* a cena 4 só usa títulos (sem texto de apoio): o título final pode ser maior e continuar com 2 tamanhos */}
      <Reveal at={T.final} from="scale" dist={0} style={{ ...centerRow, top: 340 }}>
        <h1 style={{ ...titleStyle(C.black), fontSize: 156, transform: `scale(${punch})` }}>+1º TODO DIA.</h1>
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 5 — encerramento: @kevinjdejuane + CTA (preto total)           */
/* ================================================================== */

/** Área central do CTA; as laterais ficam limpas para a tela final do YouTube. */
const CTA_W = 960;
const CTA_LEFT = (1920 - CTA_W) / 2;

const CtaButton: React.FC<{ label: string; at: number; icon: "bell" | "share" }> = ({ label, at, icon }) => {
  const f = useG();
  const hit = f >= s2f(at) ? 1 + 0.08 * Math.sin(Math.min(1, (f - s2f(at)) / 12) * Math.PI) : 1;
  return (
    <div
      style={{
        width: 520,
        height: 104,
        borderRadius: 52,
        background: C.gold,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        transform: `scale(${hit})`,
      }}
    >
      <svg width={44} height={44} viewBox="0 0 44 44" fill="none" stroke={C.black} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {icon === "bell" ? (
          <>
            <path d="M10 32 L34 32 L31 27 L31 18 A9 9 0 0 0 13 18 L13 27 Z" />
            <path d="M18 37 A4 4 0 0 0 26 37" />
          </>
        ) : (
          <>
            <circle cx={33} cy={10} r={5} />
            <circle cx={11} cy={22} r={5} />
            <circle cx={33} cy={34} r={5} />
            <path d="M15 20 L29 12 M15 24 L29 32" />
          </>
        )}
      </svg>
      <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: S_SIZE, letterSpacing: "0.04em", color: C.black }}>{label}</span>
    </div>
  );
};

export const Scene5: React.FC = () => {
  const f = useG();
  const line = enter(f, 54.0);
  return (
    <Scene from={S.outro} to={END} bg={C.black}>
      <Reveal at={53.5} from="up" floatAmp={0} style={{ left: CTA_LEFT, width: CTA_W, top: 250, display: "flex", justifyContent: "center" }}>
        <p style={supportStyle(dim(C.white, 0.6))}>O MÉTODO +1º TODO DIA</p>
      </Reveal>
      <Reveal at={53.6} from="scale" floatAmp={3} style={{ left: CTA_LEFT, width: CTA_W, top: 330, display: "flex", justifyContent: "center" }}>
        <h1 style={titleStyle(C.white)}>
          <span style={{ color: C.gold }}>@</span>kevinjdejuane
        </h1>
      </Reveal>
      <div
        style={{
          position: "absolute",
          left: 960 - 90 * line,
          top: 470,
          width: 180 * line,
          height: 8,
          borderRadius: 4,
          background: C.gold,
        }}
      />
      <Reveal at={T.subscribe - 0.2} from="up" floatAmp={3} style={{ left: CTA_LEFT, width: CTA_W, top: 540, display: "flex", justifyContent: "center" }}>
        <CtaButton label="INSCREVA-SE" at={T.subscribe} icon="bell" />
      </Reveal>
      <Reveal at={T.share - 0.2} from="up" floatAmp={3} phase={40} style={{ left: CTA_LEFT, width: CTA_W, top: 684, display: "flex", justifyContent: "center" }}>
        <CtaButton label="COMPARTILHE" at={T.share} icon="share" />
      </Reveal>
      <Reveal at={T.seeYou} from="up" floatAmp={0} style={{ left: CTA_LEFT, width: CTA_W, top: 860, display: "flex", justifyContent: "center" }}>
        <p style={supportStyle(dim(C.white, 0.6))}>TE VEJO NO PRÓXIMO PASSO</p>
      </Reveal>
    </Scene>
  );
};

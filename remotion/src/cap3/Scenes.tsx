import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { enter, float, prog, s2f } from "../anim";
import { C, COL_L, COL_R, supportStyle, titleStyle } from "../theme";
import { Chip, Reveal, Scene, Shaker, TopTitle, centerRow, dim, useG } from "../ui";
import {
  AlarmClock,
  Battery,
  Calendar,
  DayChain,
  FlatResult,
  FloorCeiling,
  GoodBadDay,
  IconBank,
  IconNumbers,
  IconScale,
  PISO,
  PaperSheet,
  StepBlock,
  TETO,
} from "./parts";
import { CAL_DAYS, CAP3_FRAMES, CARDS, CHAIN_AT, PILLS, S, T, calCheckAt } from "./timing";

const END = CAP3_FRAMES / 30;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Valor animado por keyframes (segundos → valor) com Easing.out(cubic) em cada trecho. */
const keyframes = (f: number, ks: [number, number][]) =>
  interpolate(
    f,
    ks.map(([t]) => s2f(t)),
    ks.map(([, v]) => v),
    { ...clamp, easing: Easing.out(Easing.cubic) },
  );

/** Selo "REGRA 0X" acima do título (zona superior). */
const RuleKicker: React.FC<{ at: number; until: number; text: string; color: string }> = ({ at, until, text, color }) => (
  <Reveal at={at} until={until} floatAmp={0} style={{ ...centerRow, top: 92 }}>
    <p style={supportStyle(color)}>{text}</p>
  </Reveal>
);

/** Título da regra, logo abaixo do selo. */
const RuleTitle: React.FC<{ at: number; until?: number; color: string; children: React.ReactNode }> = (p) => (
  <TopTitle {...p} top={160} />
);

/* ================================================================== */
/* CENA 1 — intro: 3 regras simples (fundo escuro)                     */
/* ================================================================== */

export const Scene1: React.FC = () => {
  const f = useG();
  const base = prog(f, 4.3, 5.6);
  const cardW = 420;
  const gap = 80;
  const rowW = 3 * cardW + 2 * gap;
  const left0 = (1920 - rowW) / 2;
  return (
    <Scene from={0} to={S.rule1} bg={C.black} fadeIn={false}>
      <TopTitle at={T.practice} until={4.0} color={C.white}>
        NA PRÁTICA
      </TopTitle>
      <Reveal at={2.4} until={4.0} from="scale" style={{ ...centerRow, top: 500 }}>
        <Chip text="SEM DEPENDER DE MOTIVAÇÃO" color={C.black} bg={C.gold} />
      </Reveal>
      <TopTitle at={T.method} until={T.rules - 0.06} color={C.white}>
        O MÉTODO SE APOIA EM
      </TopTitle>
      <Reveal at={T.rules} until={S.rule1} from="scale" style={{ ...centerRow, top: 110 }}>
        <h1 style={titleStyle(C.white)}>
          <span style={{ color: C.gold }}>3</span> REGRAS SIMPLES
        </h1>
      </Reveal>
      {CARDS.map((c, i) => (
        <Reveal key={c.n} at={c.t} until={S.rule1} from="up" dist={80} phase={i * 30} style={{ left: left0 + i * (cardW + gap), top: 330, width: cardW }}>
          <div
            style={{
              height: 380,
              borderRadius: 32,
              border: `4px solid ${dim(C.white, 0.25)}`,
              background: dim(C.white, 0.04),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 40,
            }}
          >
            <h1 style={titleStyle(C.gold)}>{c.n}</h1>
            <p style={supportStyle(C.white)}>{c.label}</p>
          </div>
        </Reveal>
      ))}
      {/* a base onde os três pilares se apoiam */}
      <div style={{ position: "absolute", left: left0, top: 760, width: rowW * base, height: 12, borderRadius: 6, background: C.gold }} />
    </Scene>
  );
};

/* ================================================================== */
/* CENA 2 — Regra 1: piso, não teto (fundo claro)                      */
/* ================================================================== */

export const Scene2: React.FC = () => {
  const f = useG();
  // o "plano" sobe e desce: teto no dia perfeito, lá embaixo no pior dia, e por fim exatamente no piso
  const value = keyframes(f, [
    [9.0, 0],
    [T.floorWord, PISO],
    [T.ceilingWord, PISO],
    [T.ceilingWord + 0.6, TETO],
    [T.notLike, TETO],
    [T.notLike + 1.2, 0.45],
    [T.worstDay, 0.45],
    [T.worstDay + 1.0, 0.06],
    [T.promise, 0.06],
    [T.promise + 0.8, TETO],
    [T.minimum, TETO],
    [T.minimum + 1.0, PISO],
  ]);
  const good = keyframes(f, [
    [T.goodDay, 0],
    [T.goodDay + 0.8, 0.68],
  ]);
  const bad = keyframes(f, [
    [T.badDay, 0],
    [T.badDay + 0.8, PISO],
  ]);
  const ink = C.black;
  const listTop = 380;
  const faded = (at: number) => 1 - 0.7 * prog(f, at, at + 0.6);
  return (
    <Scene from={S.rule1} to={S.rule2} bg={C.white}>
      <RuleKicker at={8.5} until={S.rule2} text="REGRA 01" color={dim(ink, 0.55)} />
      <RuleTitle at={T.one} until={T.bestDay - 0.06} color={ink}>
        PISO, NÃO TETO
      </RuleTitle>
      <RuleTitle at={T.bestDay} until={T.notLike - 0.06} color={ink}>
        O MELHOR DIA POSSÍVEL
      </RuleTitle>
      <RuleTitle at={T.notLike} until={T.worstDay - 0.06} color={ink}>
        A MAIORIA NÃO É ASSIM
      </RuleTitle>
      <RuleTitle at={T.worstDay} until={T.promise - 0.06} color={ink}>
        O SEU PIOR DIA
      </RuleTitle>
      <RuleTitle at={T.promise} until={T.minimum - 0.06} color={ink}>
        1H30 TODO DIA?
      </RuleTitle>
      <RuleTitle at={T.minimum} until={T.goodDay - 0.06} color={ink}>
        UM MÍNIMO RIDÍCULO
      </RuleTitle>
      <RuleTitle at={T.goodDay} until={S.rule2} color={ink}>
        O PISO PROTEGE
      </RuleTitle>

      {/* coluna direita: régua piso × teto, depois dia bom × dia ruim */}
      <Reveal at={9.0} until={T.goodDay - 0.1} from="right" floatAmp={3} style={{ left: COL_R.left, top: 330 }}>
        <FloorCeiling value={value} floorAt={T.floorWord} ceilAt={T.ceilingWord} />
      </Reveal>
      <Reveal at={T.goodDay} until={S.rule2} from="right" floatAmp={3} style={{ left: COL_R.left, top: 330 }}>
        <GoodBadDay good={good} bad={bad} />
      </Reveal>

      {/* coluna esquerda */}
      <Reveal at={T.floorWord} until={T.bestDay - 0.06} style={{ left: COL_L.left, top: 470 }}>
        <p style={supportStyle(ink)}>
          <span style={{ background: C.gold, padding: "2px 14px", borderRadius: 10 }}>PISO</span> = O MÍNIMO
        </p>
      </Reveal>
      <Reveal at={T.ceilingWord} until={T.bestDay - 0.06} style={{ left: COL_L.left, top: 570 }}>
        <p style={supportStyle(ink)}>TETO = O MÁXIMO</p>
      </Reveal>

      {[
        { t: T.sleptWell, label: "DORMIU BEM" },
        { t: T.excited, label: "ANIMADO" },
        { t: T.twoHours, label: "2H LIVRES" },
      ].map((it, i) => (
        <Reveal key={it.label} at={it.t} until={T.worstDay - 0.06} from="left" phase={i * 20} style={{ left: COL_L.left, top: listTop + i * 120 }}>
          <div style={{ opacity: faded(T.notLike) }}>
            <Chip text={it.label} color={ink} border={ink} />
          </div>
        </Reveal>
      ))}

      {[
        { t: 23.3, label: "DORMIU MAL" },
        { t: 23.96, label: "SEM ÂNIMO" },
        { t: 24.6, label: "SEM TEMPO" },
      ].map((it, i) => (
        <Reveal key={it.label} at={it.t} until={T.promise - 0.06} from="left" phase={i * 20} style={{ left: COL_L.left, top: listTop + i * 120 }}>
          <Chip text={it.label} color={dim(ink, 0.6)} border={dim(ink, 0.3)} />
        </Reveal>
      ))}

      <Reveal at={29.58} until={T.goodDay - 0.06} style={{ left: COL_L.left, top: listTop }}>
        <p style={supportStyle(dim(ink, 0.6))}>PEQUENO DEMAIS PARA FALHAR:</p>
      </Reveal>
      {PILLS.map((p, i) => (
        <Reveal key={p.label} at={p.t} until={T.goodDay - 0.06} from="left" phase={i * 25} style={{ left: COL_L.left, top: listTop + 90 + i * 120 }}>
          <Chip text={p.label} color={C.black} bg={C.gold} />
        </Reveal>
      ))}

      <Reveal at={T.badDay + 0.6} until={S.rule2} style={{ left: COL_L.left, top: 470 }}>
        <p style={supportStyle(dim(ink, 0.6))}>SUA CORRENTE</p>
      </Reveal>
      <Reveal at={T.badDay + 0.7} until={S.rule2} floatAmp={0} style={{ left: COL_L.left, top: 560 }}>
        <DayChain n={7} size={76} gap={28} checkAt={(i) => T.badDay + 0.8 + i * 0.22} ink={ink} fill={C.gold} checkColor={C.black} linkColor={C.black} />
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 3 — Regra 2: nunca negocie com a sua palavra (fundo escuro)    */
/* ================================================================== */

export const Scene3: React.FC = () => {
  const f = useG();
  const conf = keyframes(f, [
    [T.snooze, 1],
    [T.snooze + 0.4, 0.72],
    [T.worthless, 0.72],
    [T.worthless + 0.5, 0.52],
    [T.breaks, 0.52],
    [T.breaks + 0.5, 0.38],
    [T.melts, 0.38],
    [T.melts + 1.3, 0.2],
  ]);
  const paperFade = prog(f, T.paper, T.paper + 0.8);
  return (
    <Scene from={S.rule2} to={S.rule3} bg={C.black}>
      <Shaker times={[T.snooze]} amp={10}>
        <RuleKicker at={43.85} until={S.rule3} text="REGRA 02" color={C.gold} />
        <RuleTitle at={T.two} until={T.says - 0.06} color={C.white}>
          NÃO NEGOCIE
        </RuleTitle>
        <RuleTitle at={T.says} until={T.only20 - 0.06} color={C.white}>
          “VOU ACORDAR CEDO”
        </RuleTitle>
        <RuleTitle at={T.only20} until={T.taught - 0.06} color={C.white}>
          NÃO FORAM SÓ 20 MIN
        </RuleTitle>
        <RuleTitle at={T.taught} until={T.breaks - 0.06} color={C.white}>
          PROMESSA SEM VALOR
        </RuleTitle>
        <RuleTitle at={T.breaks} until={T.keep - 0.06} color={C.white}>
          A CONFIANÇA <span style={{ color: C.gold }}>DERRETE</span>
        </RuleTitle>
        <RuleTitle at={T.keep} until={T.step - 0.06} color={C.white}>
          CUMPRA O MÍNIMO
        </RuleTitle>
        <RuleTitle at={T.step} until={S.rule3} color={C.white}>
          PASSO &gt; PLANO
        </RuleTitle>

        {/* esquerda: despertador + soneca */}
        <Reveal at={46.4} until={T.keep - 0.1} from="left" floatAmp={0} style={{ left: COL_L.left + (COL_L.width - 440) / 2, top: 360 }}>
          <AlarmClock ringFrom={T.says} pressAt={T.snooze - 0.1} />
        </Reveal>
        <Reveal at={T.snooze} until={T.keep - 0.1} from="scale" style={{ left: COL_L.left, width: COL_L.width, top: 860, display: "flex", justifyContent: "center" }}>
          <Chip text="SONECA" color={C.black} bg={C.gold} />
        </Reveal>

        {/* direita: bateria de autoconfiança */}
        <Reveal at={47.1} until={T.keep - 0.1} style={{ left: COL_R.left, top: 400 }}>
          <p style={supportStyle(C.white)}>AUTOCONFIANÇA</p>
        </Reveal>
        <Reveal at={47.2} until={T.keep - 0.1} from="right" floatAmp={3} style={{ left: COL_R.left, top: 490 }}>
          <Battery value={conf} flicker={conf < 0.25} />
        </Reveal>
        <Reveal at={47.3} until={T.keep - 0.1} style={{ left: COL_R.left, top: 780 }}>
          <p style={{ ...supportStyle(conf < 0.25 ? C.gold : C.white), fontVariantNumeric: "tabular-nums" }}>{Math.round(conf * 100)}%</p>
        </Reveal>

        {/* depois: plano perfeito apagado × passo cumprido */}
        <Reveal at={T.plan} until={S.rule3} from="left" floatAmp={3} style={{ left: COL_L.left + (COL_L.width - 380) / 2, top: 350 }}>
          <div style={{ transform: `rotate(${-6 * paperFade}deg) translateY(${30 * paperFade}px)` }}>
            <PaperSheet faded={paperFade} />
          </div>
        </Reveal>
        <Reveal at={T.plan + 0.2} until={S.rule3} style={{ left: COL_L.left, width: COL_L.width, top: 860, display: "flex", justifyContent: "center" }}>
          <div style={{ opacity: 1 - 0.6 * paperFade }}>
            <Chip text="PLANO PERFEITO" color={C.white} border={dim(C.white, 0.35)} />
          </div>
        </Reveal>
        <Reveal at={T.keep + 0.2} until={S.rule3} from="scale" floatAmp={4} style={{ left: COL_R.left + (COL_R.width - 380) / 2, top: 380 }}>
          <StepBlock doneAt={T.done} />
        </Reveal>
        <Reveal at={T.done + 0.1} until={S.rule3} style={{ left: COL_R.left, width: COL_R.width, top: 860, display: "flex", justifyContent: "center" }}>
          <Chip text="PASSO CUMPRIDO" color={C.black} bg={C.gold} />
        </Reveal>
      </Shaker>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 4 — Regra 3: proteja a sequência (fundo claro)                 */
/* ================================================================== */

export const Scene4: React.FC = () => {
  const f = useG();
  const ink = C.black;
  const result = prog(f, T.three, T.nothing + 1);
  const gray = prog(f, T.calendar - 0.3, T.calendar + 0.4);
  const icons = [
    { t: T.scale, label: "BALANÇA", Icon: IconScale },
    { t: T.bank, label: "CONTA BANCÁRIA", Icon: IconBank },
    { t: T.numbers, label: "NÚMEROS", Icon: IconNumbers },
  ];
  const calLit = f >= s2f(T.calendar);
  return (
    <Scene from={S.rule3} to={S.final} bg={C.white}>
      <RuleKicker at={72.5} until={S.final} text="REGRA 03" color={dim(ink, 0.55)} />
      <RuleTitle at={T.three} until={T.late - 0.06} color={ink}>
        PROTEJA A SEQUÊNCIA
      </RuleTitle>
      <RuleTitle at={T.late} until={T.days - 0.06} color={ink}>
        O RESULTADO ATRASA
      </RuleTitle>
      <RuleTitle at={T.days} until={T.nothing - 0.06} color={ink}>
        DIAS, SEMANAS, MESES
      </RuleTitle>
      <RuleTitle at={T.nothing} until={T.quit - 0.06} color={ink}>
        E NADA MUDA?
      </RuleTitle>
      <RuleTitle at={T.quit} until={T.game - 0.06} color={ink}>
        AQUI A MAIORIA PARA
      </RuleTitle>
      <RuleTitle at={T.game} until={T.calendar - 0.06} color={ink}>
        O JOGO DO +1º
      </RuleTitle>
      <RuleTitle at={T.calendar} until={S.final} color={ink}>
        OLHE O <span style={{ background: C.gold, padding: "0 18px", borderRadius: 14 }}>CALENDÁRIO</span>
      </RuleTitle>

      {/* parte 1: calendário marcando × resultado parado */}
      <Reveal at={73.0} until={T.game - 0.1} from="left" floatAmp={3} style={{ left: COL_L.left + 20, top: 340 }}>
        <Calendar days={CAL_DAYS} checkAt={calCheckAt} ink={ink} accent={C.gold} />
      </Reveal>
      <Reveal at={T.late} until={T.game - 0.1} style={{ left: COL_R.left + 40, top: 360 }}>
        <p style={supportStyle(dim(ink, 0.6))}>RESULTADO</p>
      </Reveal>
      <Reveal at={T.late + 0.1} until={T.game - 0.1} from="right" floatAmp={3} style={{ left: COL_R.left + 40, top: 440 }}>
        <FlatResult progress={result} />
      </Reveal>
      <Reveal at={T.quit + 0.2} until={T.game - 0.1} style={{ left: COL_R.left + 40, top: 860 }}>
        <Chip text="QUEM DESISTE, PARA AQUI" color={ink} border={ink} />
      </Reveal>

      {/* parte 2: balança, conta e números apagam; o calendário acende */}
      {icons.map((it, i) => (
        <Reveal key={it.label} at={it.t - 0.25} until={S.final} from="left" phase={i * 20} style={{ left: COL_L.left, top: 370 + i * 170 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 36, opacity: 1 - 0.75 * gray }}>
            <it.Icon c={gray > 0.5 ? dim(ink, 0.5) : ink} />
            <p style={{ ...supportStyle(ink), textDecoration: gray > 0.5 ? "line-through" : "none", textDecorationThickness: 4 }}>{it.label}</p>
          </div>
        </Reveal>
      ))}
      <Reveal at={T.game + 0.3} until={S.final} from="scale" floatAmp={calLit ? 4 : 0} style={{ left: COL_R.left + 80, top: 340 }}>
        <div style={{ opacity: 0.18 + 0.82 * gray, transform: `scale(${1 + 0.04 * enter(f, T.calendar)})` }}>
          <Calendar days={CAL_DAYS} checkAt={(i) => T.calendar + 0.2 + i * 0.03} ink={ink} accent={C.gold} cell={80} />
        </div>
      </Reveal>
    </Scene>
  );
};

/* ================================================================== */
/* CENA 5 — fechamento: VOCÊ VENCEU O DIA (amarelo, texto preto)       */
/* ================================================================== */

export const Scene5: React.FC = () => {
  const f = useG();
  const n = 7;
  const size = 130;
  const gap = 70;
  const w = n * size + (n - 1) * gap;
  const won = enter(f, T.won);
  const lastX = (1920 - w) / 2 + (n - 1) * (size + gap);
  return (
    <Scene from={S.final} to={END} bg={C.gold}>
      <TopTitle at={S.final + 0.1} until={T.won - 0.06} color={C.black}>
        CORRENTE INTACTA
      </TopTitle>
      <Reveal at={T.won} from="scale" style={{ ...centerRow, top: 110 }}>
        <h1 style={titleStyle(C.black)}>VOCÊ VENCEU O DIA</h1>
      </Reveal>
      <AbsoluteFill style={{ transform: `scale(${1 + 0.04 * won})`, transformOrigin: "50% 52%" }}>
        <div style={{ position: "absolute", left: (1920 - w) / 2 - 10, top: 470 - 10 + float(f, 3, 120) }}>
          <DayChain n={n} size={size} gap={gap} checkAt={CHAIN_AT} ink={C.black} fill={C.black} checkColor={C.gold} linkColor={C.black} />
        </div>
      </AbsoluteFill>
      <Reveal at={T.today} style={{ left: lastX - 60, width: size + 120, top: 680, display: "flex", justifyContent: "center" }}>
        <p style={supportStyle(C.black)}>HOJE</p>
      </Reveal>
    </Scene>
  );
};

/**
 * Tempos (em segundos) medidos palavra por palavra em public/cap3.mp3.
 * Duração do áudio (ffprobe): 99.082s.
 */
export const AUDIO_SECONDS = 99.082;
/** ceil(99.082 × 30) = 2973 frames + 4 de respiro para emendar no Capítulo 4. */
export const CAP3_FRAMES = Math.ceil(AUDIO_SECONDS * 30) + 4;

/** Limites das cenas (trocas de fundo). */
export const S = {
  rule1: 8.4, // "Regra número um"
  rule2: 43.74, // "Regra número dois"
  rule3: 72.38, // "Regra número três"
  final: 95.58, // "Se você não quebrou a corrente hoje"
} as const;

/** Cartões 01, 02, 03 da introdução. */
export const CARDS = [
  { t: 5.98, n: "01", label: "PISO" },
  { t: 6.76, n: "02", label: "PALAVRA" },
  { t: 7.48, n: "03", label: "SEQUÊNCIA" },
] as const;

/** Mínimos ridículos da Regra 1. */
export const PILLS = [
  { t: 32.84, label: "10 MIN TREINO" },
  { t: 34.04, label: "1 PÁGINA" },
  { t: 35.52, label: "20 MIN PROJETO" },
] as const;

export const T = {
  // intro
  practice: 0.68,
  method: 4.18,
  rules: 6.76,
  // regra 1
  one: 9.52, // "defina o seu piso"
  floorWord: 10.18,
  ceilingWord: 11.52,
  bestDay: 12.6, // "planeja para o melhor dia"
  sleptWell: 15.76,
  excited: 16.82,
  twoHours: 17.72,
  notLike: 19.3, // "O problema é que a maioria dos dias não é assim"
  worstDay: 22.34, // "Disciplina de verdade é medida no seu pior dia"
  promise: 26.34, // "prometer treinar uma hora e meia"
  minimum: 28.62, // "defina um mínimo"
  goodDay: 38.02, // "No dia bom"
  badDay: 39.82, // "No dia ruim"
  chain: 42.06, // "protege a sua corrente"
  // regra 2
  two: 45.16, // "nunca negocie"
  says: 49.36, // "hoje eu vou acordar cedo"
  snooze: 51.54, // "botão soneca"
  only20: 52.26,
  taught: 54.66, // "Você ensinou para o seu cérebro"
  worthless: 57.0, // "não vale nada"
  breaks: 58.66, // "quando você quebra pequenos acordos"
  melts: 62.3, // "derrete em silêncio"
  keep: 64.46, // "cumpra o que prometeu"
  plan: 66.9,
  step: 67.76, // "Um passo pequeno cumprido"
  done: 68.54, // "cumprido"
  paper: 70.94, // "plano perfeito que ficou no papel"
  // regra 3
  three: 73.74, // "proteja a sequência"
  late: 77.12, // "O resultado sempre chega atrasado"
  days: 79.76, // "por dias, semanas, às vezes meses"
  nothing: 84.0, // "e parece que nada muda"
  quit: 85.62, // "É exatamente aí que a maioria para"
  game: 88.14, // "Mas quem entende o jogo"
  scale: 91.12, // "balança"
  bank: 92.0, // "conta bancária"
  numbers: 93.34, // "números"
  calendar: 94.28, // "Olha para o calendário"
  // final
  today: 97.0, // "corrente hoje"
  won: 97.74, // "você venceu o dia"
} as const;

/** Calendário da Regra 3: 35 dias marcados enquanto a fala percorre "dias, semanas, meses". */
export const CAL_DAYS = 35;
export const calCheckAt = (i: number) => (i === 0 ? 74.34 : T.days + 5.4 * Math.pow(i / (CAL_DAYS - 1), 0.8));

/** Corrente final: 7 dias se fechando até "hoje". */
export const CHAIN_AT = (i: number) => 95.8 + i * 0.2;

/** O pico do riser.wav cai em 3.83s: chega no "você venceu o dia". */
export const RISER_AT = T.won - 3.83;

/**
 * Tempos (em segundos) medidos palavra por palavra em public/cap4.mp3.
 * Duração do áudio (ffprobe): 64.131s.
 */
export const AUDIO_SECONDS = 64.131;
/** ceil(64.131 × 30) = 1924 frames + 15 de respiro suave no fim do vídeo completo. */
export const CAP4_FRAMES = Math.ceil(AUDIO_SECONDS * 30) + 15;

/** Limites das cenas (trocas de fundo). */
export const S = {
  challenge: 9.68, // "Você só precisa de uma única coisa"
  commit: 16.66, // "Se quiser levar isso a sério"
  climax: 39.8, // "Porque no final das contas"
  outro: 53.34, // "Se esse vídeo fez sentido para você"
} as const;

/** Desculpas riscadas na abertura: aparecem e são riscadas quando faladas. */
export const EXCUSES = [
  { t: 4.38, strike: 5.2, label: "PLANO PERFEITO" },
  { t: 6.26, strike: 7.42, label: "PRÓXIMA SEGUNDA" },
  { t: 8.28, strike: 9.18, label: "CHEIO DE VONTADE" },
] as const;

/** As 3 opções de +1º. */
export const OPTIONS = [
  { t: 24.66, label: "20 MIN TREINO" },
  { t: 25.82, label: "ESTUDAR SEM CELULAR" },
  { t: 27.66, label: "FOCAR NO PROJETO" },
] as const;

/** Grade de 30 dias (6 × 5) preenchendo durante "não falhar nele por trinta dias seguidos". */
export const GRID_DAYS = 30;
export const gridAt = (i: number) => 13.9 + i * 0.075;

export const T = {
  wholeLife: 0.3,
  noNeed: 3.3,
  oneThing: 10.78, // "uma única coisa"
  habit: 12.42, // "um hábito pequeno"
  today: 13.08,
  noFail: 14.18,
  thirty: 15.06, // "30 dias seguidos"
  serious: 16.86,
  choose: 19.12, // "escolhe agora mesmo"
  next30: 22.76, // "pelos próximos 30 dias"
  write: 29.66, // "Escreve aqui nos comentários"
  typeFrom: 30.34,
  typeTo: 32.4,
  words: 33.58, // "coloca em palavras"
  dayByDay: 34.56, // "cumpre um dia de cada vez"
  idea: 37.5, // "só uma ideia"
  identity: 38.52, // "vira identidade"
  impossible: 42.62, // "fazer o impossível uma vez"
  simple: 44.32, // "repetir o simples todos os dias"
  nobody: 47.88, // "quando ninguém está olhando"
  noWill: 49.48, // "quando você não tem vontade nenhuma"
  final: 51.44, // "Mais um grau todo dia"
  subscribe: 55.44, // "se inscreve no canal"
  share: 58.42, // "compartilha"
  seeYou: 62.32, // "Te vejo no próximo passo"
} as const;

/** Degraus do clímax: um a cada 0,62s, num ritmo constante. */
export const STEPS = 15;
export const stepAt = (i: number) => 40.3 + i * 0.62;

/** O pico do riser.wav (3,83s) cai na entrada do clímax "Porque no final das contas". */
export const RISER_AT = S.climax - 3.83;

/**
 * Tempos (em segundos) medidos palavra por palavra em public/cap2.mp3.
 * Duração do áudio (ffprobe): 76.434s.
 */
export const AUDIO_SECONDS = 76.434;
/** ceil(76.434 × 30) = 2294 frames + 4 de respiro para emendar no Capítulo 3. */
export const CAP2_FRAMES = Math.ceil(AUDIO_SECONDS * 30) + 4;

/** Limites das cenas (trocas de fundo). */
export const S = {
  ice: 6.68, // "A primeira é um bloco de gelo"
  turn: 24.6, // "mas no instante em que a temperatura sobe só mais um grau"
  plane: 35.7, // "A segunda imagem é um avião"
  abyss: 46.86, // "Mas depois de dez horas de voo"
  life: 55.34, // "Na sua vida acontece exatamente a mesma coisa"
  direction: 63.58, // "É a direção em que você se move"
  up: 67.06, // "Mais um grau para cima todo dia"
  down: 71.36, // "Menos um grau todo dia"
} as const;

/** Termômetro: -10 → -9 → -8 → -5 → -1 (cada um quando é falado) → 0. */
export const TEMPS = [
  { t: 9.24, v: -10 },
  { t: 12.38, v: -9 },
  { t: 15.04, v: -8 },
  { t: 16.2, v: -5 },
  { t: 17.6, v: -1 },
  { t: 28.3, v: 0 }, // "chega a zero"
] as const;

export const T = {
  tiny: 1.72, // "minúsculo"
  wins: 2.48, // "vence"
  twoImages: 5.22, // "duas imagens"
  block: 7.56,
  nothing: 13.82, // "Nada acontece"
  hard: 19.04, // "o gelo continua duro como pedra"
  outside: 21.24, // "Quem olha de fora"
  oneMore: 26.6, // "só mais um grau"
  zero: 28.54, // "zero"
  melt: 29.2, // "o bloco inteiro derrete"
  notLost: 31.02, // "O esforço de antes não foi perdido"
  turnWord: 34.42, // "ponto de virada"
  spNy: 37.82, // "São Paulo para Nova York"
  oneDeg: 41.12, // "apenas um grau"
  takeoff: 41.96, // "decolagem"
  firstHour: 42.84, // "na primeira hora"
  nobody: 43.76, // "ninguém percebe"
  airport: 49.74, // "não erra o aeroporto"
  state: 51.42, // "erra o estado inteiro"
  hundreds: 53.32, // "centenas de quilômetros"
  perfect: 59.3, // "um dia perfeito"
  bad: 61.98, // "um dia ruim"
  level: 69.88, // "outro nível em um ano"
  sink: 74.96, // "te afunda em silêncio"
} as const;

/** O pico do riser.wav cai em 3.83s: começa antes de "Mais um grau para cima". */
export const RISER_AT = S.up - 3.83;

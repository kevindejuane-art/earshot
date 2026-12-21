/**
 * Tempos (em segundos) medidos palavra por palavra em public/cap1.mp3
 * (transcrição com timestamps por palavra). Duração do áudio (ffprobe): 80.927s.
 */
export const AUDIO_SECONDS = 80.927;
/** ceil(80.927 × 30) = 2428 frames + 4 de respiro para emendar no Capítulo 2. */
export const CAP1_FRAMES = Math.ceil(AUDIO_SECONDS * 30) + 4;

/** Limites das cenas. */
export const S = {
  hookEnd: 4.45, // "...do mesmo jeito?"
  monday: 4.45, // "Uma segunda-feira chega"
  days: 18.25, // "Durante os primeiros três dias"
  thursday: 24.1, // "mas aí chega a quinta-feira"
  throwAway: 31.78, // "Na hora, a sua mente joga tudo fora"
  restart: 36.6, // "E na semana seguinte"
  weakness: 40.84, // "A maioria das pessoas acha..."
  notWeak: 47.1, // "Você não falha porque é fraco"
  brain: 51.96, // "e o seu cérebro odeia mudanças bruscas"
  fights: 60.4, // "Ele vai lutar contra você"
  method: 67.58, // "Neste vídeo..."
  reveal: 74.1, // "método mais um grau todo dia"
} as const;

/** Lista gigante da segunda-feira: cada item marca quando é falado. */
export const LIST = [
  { t: 10.56, label: "TREINAR" },
  { t: 11.92, label: "ACORDAR 5H" },
  { t: 13.46, label: "LER 1 LIVRO" },
  { t: 14.84, label: "CORTAR TUDO" },
  { t: 16.46, label: "SEM PERDER TEMPO" },
] as const;

/** SEG, TER, QUA acendendo em "primeiros três dias". */
export const DAYS_LIT = [18.6, 19.1, 19.6] as const;
export const DAYS = ["SEG", "TER", "QUA", "QUI", "SEX"] as const;

export const T = {
  thursdayWord: 25.18,
  sleep: 26.4,
  work: 27.42,
  noEnergy: 28.92,
  breakRule: 30.48, // "quebra"
  throwWord: 33.04, // "joga"
  failedOne: 34.76, // "se eu falhei em um"
  back: 37.88, // "você volta"
  startPoint: 39.66, // "ponto de partida"
  spike: 55.96, // "cem por cento"
  survival: 58.7, // "modo de sobrevivência"
  rollercoaster: 70.74,
  motivation: 71.8,
  quit: 72.58,
  small: 77.9, // "porque parece pequeno demais para falhar"
} as const;

/** Reações do cérebro no modo de sobrevivência. */
export const REACTIONS = [
  { t: 60.5, label: "LUTA CONTRA VOCÊ" },
  { t: 62.1, label: "INVENTA DESCULPAS" },
  { t: 63.62, label: "DEIXA VOCÊ CANSADO" },
  { t: 65.2, label: "VOLTA AO CONFORTO" },
] as const;

/** O pico do riser.wav cai em 3.83s: começa 3.83s antes da revelação. */
export const RISER_AT = S.reveal - 3.83;

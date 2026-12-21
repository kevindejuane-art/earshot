# @kevinjdejuane — Remotion Studio

Vídeo manifesto **"O método +1º Todo Dia"** (16:9, 1920×1080, 30 FPS), dividido em capítulos.

```bash
npm install
npm run studio        # abre o Remotion Studio
npm run render:cap1   # out/Capitulo1.mp4 (H.264)
npm run render:cap2   # out/Capitulo2.mp4 (H.264)
npm run render:cap3   # out/Capitulo3.mp4 (H.264)
npm run render:cap4   # out/Capitulo4.mp4 (H.264)
npm run typecheck
npm run sfx           # regenera public/sfx/*.wav com o earshot (raiz deste repositório)
```

## Capítulo 1 — O erro de tentar mudar tudo de uma vez

- Áudio: `public/cap1.mp3` — 80,927 s (ffprobe) → 2428 frames + 4 de respiro = **2432 frames**.
- Tempos sincronizados palavra por palavra em `src/cap1/timing.ts`.
- Cenas em `src/cap1/Scenes.tsx`, peças gráficas em `src/cap1/parts.tsx`, SFX em `src/cap1/Capitulo1.tsx`.
- Paleta e tipografia (2 tamanhos: título 96px, apoio 44px) em `src/theme.ts`.

## Capítulo 2 — A matemática invisível de um grau

- Áudio: `public/cap2.mp3` — 76,434 s (ffprobe) → 2294 frames + 4 de respiro = **2298 frames**.
- Tempos em `src/cap2/timing.ts`; cenas em `src/cap2/Scenes.tsx`; termômetro, gelo e avião em `src/cap2/parts.tsx`.

## Capítulo 3 — Os três pilares do método +1º Todo Dia

- Áudio: `public/cap3.mp3` — 99,082 s (ffprobe) → 2973 frames + 4 de respiro = **2977 frames**.
- Tempos em `src/cap3/timing.ts`; cenas em `src/cap3/Scenes.tsx`; régua piso×teto, despertador, bateria, calendário e corrente em `src/cap3/parts.tsx`.

## Capítulo 4 — O desafio e o encerramento

- Áudio: `public/cap4.mp3` — 64,131 s (ffprobe) → 1924 frames + 15 de respiro final = **1939 frames**.
- Tempos em `src/cap4/timing.ts`; cenas em `src/cap4/Scenes.tsx`.
- O `@kevinjdejuane` aparece só na cena final; as laterais (≈120–540 px e 1380–1800 px) ficam livres para a tela final do YouTube.

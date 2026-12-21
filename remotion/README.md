# @kevinjdejuane — Remotion Studio

Vídeo manifesto **"O método +1º Todo Dia"** (16:9, 1920×1080, 30 FPS), dividido em capítulos.

```bash
npm install
npm run studio        # abre o Remotion Studio
npm run render:cap1   # out/Capitulo1.mp4 (H.264)
npm run typecheck
npm run sfx           # regenera public/sfx/*.wav com o earshot (raiz deste repositório)
```

## Capítulo 1 — O erro de tentar mudar tudo de uma vez

- Áudio: `public/cap1.mp3` — 80,927 s (ffprobe) → 2428 frames + 4 de respiro = **2432 frames**.
- Tempos sincronizados palavra por palavra em `src/cap1/timing.ts`.
- Cenas em `src/cap1/Scenes.tsx`, peças gráficas em `src/cap1/parts.tsx`, SFX em `src/cap1/Capitulo1.tsx`.
- Paleta e tipografia (2 tamanhos: título 96px, apoio 44px) em `src/theme.ts`.

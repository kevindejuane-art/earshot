#!/usr/bin/env bash
# Gera os SFX sintéticos em public/sfx/ com o earshot (pip install -e .. na raiz do repositório).
set -euo pipefail
cd "$(dirname "$0")/../public/sfx"
earshot make "a soft cinematic whoosh transition" -o whoosh.wav
earshot make "a short soft UI tick" -o tick.wav
earshot make "a deep sub drop impact" -o drop.wav
earshot make "a heavy cinematic impact hit" -o impact.wav
earshot make "a cinematic riser building tension" -o riser.wav

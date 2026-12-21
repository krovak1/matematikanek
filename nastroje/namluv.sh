#!/usr/bin/env bash
# Namluvi zvuky stejnym hlasem jako Tiskanek. Pouziti: ./nastroje/namluv.sh SLOZKA_SUPERTONIC piper_cs_CZ-jirka.onnx
set -euo pipefail
ST=$(realpath $1); PI=$(realpath $2)
cd $(dirname $0)
[ -f namluv.py ] || curl -fsSL https://raw.githubusercontent.com/krovak1/tiskanek/main/nastroje/namluv.py -o namluv.py
mkdir -p ../app/assets/zvuk
python3 namluv.py $ST $PI

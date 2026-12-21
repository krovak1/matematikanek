#!/usr/bin/env bash
# MATEMATIKANEK pro Fedoru - udela vsechno: dabing, klic, nahrani na GitHub. APK pak sestavi GitHub.
# Pouziti:  bash START.sh
set -euo pipefail
HERE=$(cd $(dirname $0) && pwd)
if [ "$HERE" = "$HOME" ] || [ ! -d "$HERE/app" ]; then echo "Spust START.sh primo ze slozky matematikanek (musi v ni byt slozka app). Rozbal zip a spust: cd ~/Plocha/matematikanek && bash START.sh"; exit 1; fi
REPO_DIR=$HERE
KLIC_DIR=$HOME/matematikanek-klic
MOD=$HOME/mm-modely
VENV=$HOME/mm-venv
GH_REPO=krovak1/matematikanek
mkdir -p $MOD $KLIC_DIR

echo "== 1/7 Systemove balicky (zeptam se na heslo sudo)"
need=""
for c in curl wget git gh keytool; do command -v $c >/dev/null || need="$need $c"; done
[ -n "$need" ] && sudo dnf install -y $(echo $need | sed 's/keytool/java-latest-openjdk-headless/;s/wget/wget2-wget/')
command -v node >/dev/null || sudo dnf install -y nodejs
PY=""
for p in python3.13 python3.12 python3.11; do
  command -v $p >/dev/null || sudo dnf install -y $p || true
  if command -v $p >/dev/null; then PY=$p; break; fi
done
[ -n "$PY" ] || PY=python3
echo "Pouziji $PY"
if ! ffmpeg -hide_banner -encoders 2>/dev/null | grep -q libmp3lame; then
  echo "Potrebuji plny ffmpeg s MP3 (RPM Fusion)."
  sudo dnf install -y https://mirrors.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm
  sudo dnf install -y ffmpeg --allowerasing
fi

echo "== 2/7 Prihlaseni k GitHubu"
gh auth status >/dev/null 2>&1 || gh auth login
gh auth setup-git

echo "== 3/7 Projekt (pouziji slozku, ve ktere je tento skript)"
cd $REPO_DIR
if [ "$(git rev-parse --show-toplevel 2>/dev/null)" != "$HERE" ]; then
  git init -q -b main
fi
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/$GH_REPO
git fetch -q origin
git reset -q origin/main 2>/dev/null || true
git branch -M main
git config user.name >/dev/null 2>&1 || git config user.name "Marek"
git config user.email >/dev/null 2>&1 || git config user.email "marek@localhost"

echo "== 4/7 Python prostredi a knihovny"
[ -d $VENV ] || $PY -m venv $VENV
source $VENV/bin/activate
python -c "import sherpa_onnx, piper, parselmouth, librosa, numpy" 2>/dev/null || pip install sherpa-onnx piper-tts praat-parselmouth librosa numpy

echo "== 5/7 Modely hlasu (jen poprve)"
ST=$MOD/sherpa-onnx-supertonic-3-tts-int8-2026-05-11
if [ ! -f $ST/tts.json ]; then
  wget -q --show-progress -O $MOD/st.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2
  tar xf $MOD/st.tar.bz2 -C $MOD
  rm -f $MOD/st.tar.bz2
fi
PI=$MOD/piper_cs_CZ-jirka.onnx
if [ ! -f $PI ]; then
  if [ -f $HOME/piper_cs_CZ-jirka.onnx ]; then cp $HOME/piper_cs_CZ-jirka.onnx $PI; else curl -L -o $PI https://huggingface.co/speaches-ai/piper-cs_CZ-jirka-medium/resolve/main/model.onnx; fi
fi
if ! python3 -c "import json,sys;json.load(open(sys.argv[1]))" $PI.json 2>/dev/null; then
  rm -f $PI.json
  curl -fL -o $PI.json https://huggingface.co/rhasspy/piper-voices/resolve/main/cs/cs_CZ/jirka/medium/cs_CZ-jirka-medium.onnx.json
  python3 -c "import json,sys;json.load(open(sys.argv[1]))" $PI.json || { echo "Konfigurace hlasu se nestahla spravne."; exit 1; }
fi

echo "== 6/7 Namluvani dabingu (muze trvat desitky minut, hotove zvuky se preskakuji)"
mkdir -p app/assets/zvuk
bash nastroje/namluv.sh $ST $PI

echo "== 7/7 Podpisovy klic, GitHub Secrets a nahrani"
if [ ! -f $KLIC_DIR/matematikanek.jks ]; then
  while true; do
    read -r -s -p "Vymysli heslo ke klici aplikace (min. 6 znaku, zapamatuj si ho): " HESLO; echo
    [ ${#HESLO} -ge 6 ] && break
    echo "Moc kratke."
  done
  keytool -genkeypair -keystore $KLIC_DIR/matematikanek.jks -alias mm -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Matematikanek" -storepass "$HESLO" -keypass "$HESLO"
  printf %s "$HESLO" > $KLIC_DIR/heslo.txt
  chmod 600 $KLIC_DIR/heslo.txt
  base64 -w0 $KLIC_DIR/matematikanek.jks | gh secret set MATEMATIKANEK_KLIC --repo $GH_REPO
  gh secret set MATEMATIKANEK_HESLO --repo $GH_REPO < $KLIC_DIR/heslo.txt
  echo "Klic je v $KLIC_DIR - ZALOHUJ SI HO."
fi
git add -A
if git diff --cached --quiet; then echo "Neni co nahravat."; else git commit -m "Matematikanek 3.0: ucebnice, dabing"; git push -u origin main; fi
gh workflow run apk.yml --repo $GH_REPO --ref main || true

echo
echo "HOTOVO. GitHub ted sestavi aplikaci (1-3 minuty). Stahni ji tady:"
echo "https://github.com/$GH_REPO/releases"

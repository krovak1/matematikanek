#!/usr/bin/env bash
# SESTAVI APK LOKALNE na tomto pocitaci (Fedora), bez GitHubu. Vysledek: vystup/Matematikanek-<verze>.apk
# Pouziti:  bash sestav-lokalne.sh               (namluvi chybejici zvuky, sestavi)
#           bash sestav-lokalne.sh bez-dabingu    (sestavi bez namluvani)
#           bash sestav-lokalne.sh instaluj       (po sestaveni nainstaluje do telefonu pres USB, pokud je pripojen)
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd)
source "$ROOT/nastroje/spolecne.sh"
zkontroluj_slozku
cd "$ROOT"
SDK=$HOME/android-sdk
BTV=35.0.0; PLV=android-35

echo "== Nastroje"
dnf_kdyz_chybi javac java-latest-openjdk-devel
dnf_kdyz_chybi unzip unzip
dnf_kdyz_chybi curl curl

echo "== Android SDK (jen poprve, asi 1 GB)"
SM=$SDK/cmdline-tools/latest/bin/sdkmanager
if [ ! -x $SM ]; then
  mkdir -p $SDK/cmdline-tools; T=$(mktemp -d)
  for B in 11076708 17093898 15859902; do
    curl -fL -o $T/ct.zip https://dl.google.com/android/repository/commandlinetools-linux-${B}_latest.zip && break || true
  done
  [ -s $T/ct.zip ] || { echo "Nepodarilo se stahnout Android command-line tools."; exit 1; }
  unzip -q $T/ct.zip -d $T
  rm -rf $SDK/cmdline-tools/latest; mv $T/cmdline-tools $SDK/cmdline-tools/latest; rm -rf $T
fi
if [ ! -d $SDK/build-tools/$BTV ] || [ ! -f $SDK/platforms/$PLV/android.jar ]; then
  yes | $SM --sdk_root=$SDK --licenses >/dev/null || true
  $SM --sdk_root=$SDK "platforms;$PLV" "build-tools;$BTV"
fi
BT=$SDK/build-tools/$BTV; JAR=$SDK/platforms/$PLV/android.jar

[ "${1:-}" = "bez-dabingu" ] || dabing
klic

echo "== Sestavuji APK"
V=$(tr -d '[:space:]' < VERSION)
export ANDROID_HOME="$SDK" KLIC_DIR
if ! command -v gradle >/dev/null; then
  G="$HOME/.cache/matematikanek"
  mkdir -p "$G"
  if [ ! -x "$G/gradle-8.9/bin/gradle" ]; then
    URL=https://services.gradle.org/distributions/gradle-8.9-bin.zip
    curl -fsSL "$URL" -o "$G/gradle.zip"
    echo "$(curl -fsSL "$URL.sha256")  $G/gradle.zip" | sha256sum -c -
    unzip -qo "$G/gradle.zip" -d "$G"
  fi
  export PATH="$G/gradle-8.9/bin:$PATH"
fi
bash sestav-apk.sh

if [ "${1:-}" = "instaluj" ]; then
  dnf_kdyz_chybi adb android-tools
  adb install -r vystup/Matematikanek-$V.apk
else
  echo "Do telefonu: prekopiruj soubor (USB, Bluetooth, Quick Share) a otevri ho, nebo spust: bash sestav-lokalne.sh instaluj"
fi

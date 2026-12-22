#!/usr/bin/env bash
# Sestavi Matematikanek-<verze>.apk do slozky vystup/ (Ubuntu/Debian bez Android Studia).
# sudo apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk-headless
set -euo pipefail
cd $(dirname $0)
V=$(tr -d '[:space:]' < VERSION); if [[ "$V" == 2.0.0-beta.* ]]; then KOD=$((30502+${V##*.})); else IFS=. read -r a b c <<< "$V"; KOD=$((a*10000+b*100+c)); fi
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
[ -f klic/matematikanek.jks ] && [ -f klic/heslo.txt ] || { echo 'Chybi klic/matematikanek.jks a klic/heslo.txt'; exit 1; }
rm -rf tmp; mkdir -p tmp/tridy vystup
javac -nowarn -source 7 -target 7 -encoding UTF-8 -bootclasspath $JAR -d tmp/tridy $(find app/java -name '*.java')
test -f tmp/tridy/cz/krovak/matematikanek/MainActivity.class
dalvik-exchange --dex --output=tmp/classes.dex tmp/tridy
aapt package -f -M app/AndroidManifest.xml -S app/res -A app/assets -I $JAR --min-sdk-version 24 --target-sdk-version 34 --version-code $KOD --version-name $V -0 mp3 -F tmp/a.apk
(cd tmp && aapt add a.apk classes.dex >/dev/null)
zipalign -f 4 tmp/a.apk tmp/b.apk
apksigner sign --ks klic/matematikanek.jks --ks-pass file:klic/heslo.txt --out vystup/Matematikanek-$V.apk tmp/b.apk
rm -rf tmp vystup/*.idsig
echo Hotovo: vystup/Matematikanek-$V.apk

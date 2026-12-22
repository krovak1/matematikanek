#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
V=$(tr -d '[:space:]' < VERSION)
BT="${ANDROID_HOME:?Nastav ANDROID_HOME}/build-tools/35.0.0"
KEY="${KLIC_DIR:-klic}"
APK="vystup/Matematikanek-$V.apk"
mkdir -p vystup
gradle --no-daemon assembleRelease
mapfile -t files < <(find build/outputs/apk/release -name '*-unsigned.apk')
test "${#files[@]}" = 1
"$BT/apksigner" sign --ks "$KEY/matematikanek.jks" --ks-pass "file:$KEY/heslo.txt" --out "$APK" "${files[0]}"
"$BT/apksigner" verify --verbose --print-certs "$APK"
"$BT/zipalign" -c 4 "$APK"
"$BT/aapt" dump badging "$APK" > build/badging.txt
grep -F "package: name='cz.krovak.matematikanek' versionCode='$(cat VERSION_CODE)' versionName='$V'" build/badging.txt
grep -Fx "sdkVersion:'24'" build/badging.txt
if grep -q 'android.permission.INTERNET' build/badging.txt; then exit 1; fi
unzip -tq "$APK"
python3 tests/apk.py "$APK"
sha256sum "$APK"

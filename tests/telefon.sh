#!/usr/bin/env bash
set -euo pipefail
pkg=cz.krovak.matematikanek
adb install -r vystup/*.apk
adb shell svc wifi disable
adb shell svc data disable
adb logcat -c
trap 'adb logcat -d -s AndroidRuntime:E chromium:E' EXIT
adb shell am start -W -n "$pkg/.MainActivity"
for attempt in {1..20}; do
  sleep 2
  adb shell pidof "$pkg" >/dev/null
  adb shell uiautomator dump /sdcard/screen.xml >/dev/null || continue
  adb exec-out cat /sdcard/screen.xml >screen.xml
  if grep -q 'Do jaké třídy chodíš' screen.xml; then
    echo "Offline WebView OK"
    exit 0
  fi
done
head -c 1500 screen.xml
exit 1

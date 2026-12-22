#!/usr/bin/env bash
set -euo pipefail
pkg=cz.krovak.matematikanek
adb install -r vystup/*.apk
adb shell svc wifi disable
adb shell svc data disable
adb logcat -c
trap 'adb logcat -d -s AndroidRuntime:E chromium:E' EXIT
await_screen(){
  for attempt in {1..15}; do
    sleep 2
    adb shell pidof "$pkg" >/dev/null || return 1
    adb shell uiautomator dump /sdcard/screen.xml >/dev/null || continue
    adb exec-out cat /sdcard/screen.xml >screen.xml
    if grep -Fq "$1" screen.xml; then
      echo "Offline WebView OK — $1"
      return 0
    fi
  done
  head -c 1500 screen.xml
  return 1
}
adb shell am start -W -n "$pkg/.MainActivity"
await_screen 'Do jaké třídy chodíš'
python3 - <<'PY'
import re, subprocess, xml.etree.ElementTree as ET
for node in ET.parse('screen.xml').iter('node'):
    if '1. třída' in (node.get('text'),node.get('content-desc')):
        x,y,r,b=map(int,re.findall(r'\d+',node.get('bounds')))
        subprocess.run(['adb','shell','input','tap',str((x+r)//2),str((y+b)//2)],check=True)
        break
else:
    raise RuntimeError('No accessible grade button')
PY
await_screen 'Denní výzva'
adb shell am force-stop "$pkg"
adb shell am start -W -n "$pkg/.MainActivity"
await_screen 'Denní výzva'

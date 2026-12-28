#!/usr/bin/env bash
set -euo pipefail
# český dabing se při běžném sestavení namlouvá znovu, tady se vezme hotový z posledního vydání
gh release download --repo "$GITHUB_REPOSITORY" --pattern '*.apk' --dir "$RUNNER_TEMP/vydani"
unzip -q -n "$RUNNER_TEMP"/vydani/*.apk 'assets/*' -d "$RUNNER_TEMP/z"; cp -rn "$RUNNER_TEMP"/z/assets/. app/assets/
find app/assets -name '*.mp3' | wc -l
gradle --no-daemon bundleRelease
cp "$(find build/outputs/bundle/release -name '*.aab' | head -1)" vystup-play/app.aab

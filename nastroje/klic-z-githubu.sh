#!/usr/bin/env bash
set -eu
mkdir -p klic; umask 077
printf %s "$KLIC" | tr -d '[:space:]' | base64 -d > klic/matematikanek.jks
printf %s "$HESLO" | tr -d '[:space:]' > klic/heslo.txt
keytool -list -keystore klic/matematikanek.jks -storepass:file klic/heslo.txt >/dev/null 2>&1 || { echo ::error::Klic a heslo k sobe nepatri nebo klic neni cely.; exit 1; }
echo Klic je v poradku.

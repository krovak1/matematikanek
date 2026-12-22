# Matematikánek 4.0

Větev `developer` sestaví podepsané APK do artefaktu Matematikanek-APK.
Verze v souboru VERSION a rostoucí číslo v souboru VERSION_CODE se spravují samostatně.
Při další aktualizaci zvyš obě hodnoty. Verze 4.0.0 má číslo 40000 a navazuje na betu 30503.

## Sestavení

Použij JDK 17, Gradle 8.9, Android SDK 35 a Build Tools 35.0.0.
Nastav ANDROID_HOME a ulož podpisový klíč a soubor s heslem mimo Git.
Nastav KLIC_DIR na adresář s matematikanek.jks a heslo.txt.

```bash
node tests/generators.cjs
node tests/profiles.cjs
python3 -m venv /tmp/mm-voice
/tmp/mm-voice/bin/pip install edge-tts==7.4.2
/tmp/mm-voice/bin/python nastroje/dabing-beta.py
bash sestav-apk.sh
```

Dabing vyžaduje při sestavení ffmpeg a espeak-ng. Pro chybějící věty
zkusí hlas Vlasta přes Edge TTS. Při nedostupnosti použije místní český hlas
eSpeak NG. Do služby se předávají pouze výukové fráze. MP3 jsou v APK.
Skript mění mapu a zvukové soubory v pracovním adresáři, použij čistou kopii.
Test tests/telefon.sh patří na čistý emulátor s adb. Vypíná Wi-Fi a mobilní data.

## Záloha

V rodičovském nastavení zvol **Zálohovat všechny profily** a vyber umístění
mimo zařízení. Soubor JSON obsahuje jména, třídy, nastavení čtení, dokončené
úrovně, přečtené lekce, statistiky, série a bonusy. Není šifrovaný.
PIN a rozpracované příklady zůstávají na zařízení.
Volba **Obnovit zálohu** po kontrole a potvrzení nahradí všechny místní profily.
Před přenosem si proto ulož i zálohu cílového zařízení.

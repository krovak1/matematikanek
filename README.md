# Matematikánek

Android aplikace (mobil i tablet) pro děti: matematika jako hra, česky. Bez reklam, plateb a internetu. Android 7+.

- Kurzy pro **1. až 5. třídu** podle očekávaných výstupů RVP ZV (počty do 20, 100, 1000 a milionu, násobilka, dělení se zbytkem, zlomky, desetinná čísla, procenta, obvod a obsah, objem, grafy, slovní úlohy a další). Každá třída má vlastní svět a pozadí.
- Každý okruh má **Učebnici** (krátké vysvětlení s maskotem) a cvičení: 10 příkladů, 3 úrovně obtížnosti. Chyba se vrátí na konec lekce.
- **Dabing** stejným hlasem jako Tiskánek (viz níže). Dokud nejsou nahrané zvuky, čte aplikace hlasem systému.
- Postup se ukládá jen v telefonu. Nastavení je za rodičovským zámkem.

## Dabing
Všechny pevné věty, čísla 0–99, stovky a tisíce se namluví dopředu do `app/assets/zvuk`. Dlouhé věty ze slovních úloh se skládají z kousků (jméno, číslo, tvar předmětu). Čísla od 10 000 čte hlas systému.

```
pip install sherpa-onnx piper-tts praat-parselmouth librosa
./nastroje/namluv.sh SLOZKA_SUPERTONIC piper_cs_CZ-jirka.onnx
```
Skript stáhne `namluv.py` z repozitáře Tiskánek (stejný hlas), namluví jen chybějící zvuky a zapíše `app/assets/js/zvuky.js`. Pak změny pushněte.

## Úpravy
| Co | Kde |
|---|---|
| třídy, okruhy, texty učebnice | `app/assets/js/data.js` |
| generátory příkladů | `app/assets/js/app.js` (objekty `G` a `GEN`) |
| vzhled | `app/assets/styl.css` |

## Sestavení
Nová verze: zvyšte `VERSION` a pushněte do `main`. APK sestaví GitHub Actions a přidá do Releases. Lokálně na Ubuntu: `./sestav-apk.sh`. Podpisový klíč: Secrets `MATEMATIKANEK_KLIC` (base64) a `MATEMATIKANEK_HESLO`.

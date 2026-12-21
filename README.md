# Matematikánek

Android aplikace (mobil i tablet) pro děti: matematika hravě jako Duolingo, česky. Bez reklam, plateb a internetu. Android 7+.

- Cesta s 11 okruhy: počítáme do 5, do 10, víc a míň, sčítání, odčítání, porovnávání, řady čísel, doplň do 10, tvary, do dvaceti, hodiny.
- Každý okruh má 3 úrovně (hvězdičky) a postupně se zvyšuje obtížnost. Lekce má 10 příkladů, chyba se vrátí na konec lekce.
- Čtení otázek nahlas (čeština v systému telefonu), zvuky a dětské ovládání. Nastavení za rodičovskou zámkem (příklad na násobení).
- Postup se ukládá jen v telefonu.

## Úpravy
| Co | Kde |
|---|---|
| okruhy a příklady | `app/assets/js/app.js` (pole `U` a objekt `G`) |
| vzhled | `app/assets/styl.css` |

## Sestavení
Nová verze: zvyšte číslo ve `VERSION` a pushněte do `main`. APK sestaví GitHub Actions a přidá do Releases. Lokálně na Ubuntu: `./sestav-apk.sh`.

Podpisový klíč do repozitáře nepatří. Nastavte Secrets `MATEMATIKANEK_KLIC` (klíč v base64) a `MATEMATIKANEK_HESLO`. Nový klíč: `keytool -genkeypair -keystore matematikanek.jks -alias mm -keyalg RSA -keysize 2048 -validity 10000` a pak `base64 -w0 matematikanek.jks`. Klíč si zálohujte.

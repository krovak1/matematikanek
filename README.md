# Matematikánek

Android aplikace (mobil i tablet) pro děti: matematika jako hra, česky. Bez reklam, plateb a internetu. Android 7+.

## Obsah
- **6 ročníků (1.–6. třída), 98 okruhů**, každý s **5 úrovněmi** (až 490 lekcí po 10 příkladech). Úrovně 4 a 5 mají větší čísla a těžší varianty. Příklady se generují náhodně, takže se neopakují.
- Okruhy podle RVP ZV: počty do 20, 100, 1000 a milionu, násobilka a dělení, písemné počítání, zlomky, desetinná čísla, procenta, obvod, obsah a objem, úhly, souřadnice, průměr, pořadí operací, rovnice, mocniny, NSD a NSN, přímá úměra, logika, kalendář, peníze, čas a slovní úlohy.
- Každý okruh má **učebnici** o čtyřech stránkách (pravidlo, ukázka s řešením, postup, tip), která se čte nahlas. Při chybě se ukáže nápověda.
- **Denní výzva 🎁** (bonus hvězdy jednou denně), **Mix 🎲**, **série dní 🔥**, **album nálepek 🏆**, rejstřík učebnic 📚.
- **Dabing** stejným hlasem jako Tiskánek. Dokud nejsou nahrané zvuky, čte aplikace hlasem systému.
- Postup se ukládá jen v telefonu. Nastavení je za rodičovským zámkem.

## Dabing a sestavení
```
bash sestav-lokalne.sh     # APK vznikne u tebe ve složce vystup/
bash nahraj-na-github.sh   # nahraje na GitHub, APK sestaví GitHub Actions
```
Oba skripty (Fedora, `dnf`) nainstalují potřebné nástroje, namluví chybějící zvuky a použijí stejný podpisový klíč v `~/matematikanek-klic`.

## Úpravy
| Co | Kde |
|---|---|
| ročníky, okruhy, texty učebnice | `app/assets/js/data.js` |
| generátory příkladů | `app/assets/js/app.js` (objekty `G` a `GEN`) |
| vzhled | `app/assets/styl.css` |

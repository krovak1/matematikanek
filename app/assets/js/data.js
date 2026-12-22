var CISLA19=['nula','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset','jedenáct','dvanáct','třináct','čtrnáct','patnáct','šestnáct','sedmnáct','osmnáct','devatenáct'];
var DESET=['','','dvacet','třicet','čtyřicet','padesát','šedesát','sedmdesát','osmdesát','devadesát'];
var STA=['','sto','dvě stě','tři sta','čtyři sta','pět set','šest set','sedm set','osm set','devět set'];
var TIS=['','tisíc','dva tisíce','tři tisíce','čtyři tisíce','pět tisíc','šest tisíc','sedm tisíc','osm tisíc','devět tisíc'];
function dvojice(n){return n<20?CISLA19[n]:DESET[Math.floor(n/10)]+(n%10?' '+CISLA19[n%10]:'');}
function casti(n){if(!Number.isSafeInteger(n)||n<0)return null;
if(n>=10000){
  var scale=n>=1000000?1000000:1000,high=Math.floor(n/scale),low=n%scale;
  var head=scale===1000?casti(high).concat('tisíc'):
    high===1?['milion']:casti(high).concat(high<=4?'miliony':'milionů');
  return low?head.concat(casti(low)):head;
}var r=[];if(n>=1000)r.push(TIS[Math.floor(n/1000)]);var z=n%1000;if(z>=100)r.push(STA[Math.floor(z/100)]);var d=z%100;if(d>0||r.length==0)r.push(dvojice(d));return r;}
function SK(n,f){return n==1?f[0]:(n>=2&&n<=4)?f[1]:f[2];}
var OPW={'+':'plus','−':'minus','×':'krát',':':'děleno'};
var DES=['desítka','desítky','desítek'],JED=['jednotka','jednotky','jednotek'];
var VYR=[['jablko','jablka','jablek'],['kulička','kuličky','kuliček'],['bonbon','bonbony','bonbonů'],['samolepka','samolepky','samolepek'],['auto','auta','aut'],['pastelka','pastelky','pastelek']];
var JMENA=[{n:'Anička',d:'Aničce',z:1},{n:'Maruška',d:'Marušce',z:1},{n:'Honzík',d:'Honzíkovi',z:0},{n:'Péťa',d:'Péťovi',z:0}];
var UJ={m:['metr','metry','metrů'],cm:['centimetr','centimetry','centimetrů'],mm:['milimetr','milimetry','milimetrů'],dm:['decimetr','decimetry','decimetrů'],km:['kilometr','kilometry','kilometrů'],kg:['kilogram','kilogramy','kilogramů'],g:['gram','gramy','gramů'],h:['hodina','hodiny','hodin'],min:['minuta','minuty','minut'],s:['sekunda','sekundy','sekund'],l:['litr','litry','litrů'],dl:['decilitr','decilitry','decilitrů']};

var FRAZE=['Kolik jich je?','Najdi číslo','Kde je víc?','Kde je méně?','Kolik je','plus','minus','krát','děleno','se rovná','kolik','a','Které znaménko patří doprostřed?','Které číslo chybí?','Jaký je to tvar?','Kolik má stran?','Kolik je hodin?','Které číslo je sudé?','Které číslo je liché?','Kolik korun je to dohromady?','Jaký je obvod čtverce?','Jaký je obvod obdélníku?','Jaký je obsah čtverce?','Jaký je obsah obdélníku?','Jaká část je vybarvená?','Které číslo je zapsané římskými číslicemi?','Zaokrouhli','na desítky.','na stovky.','na tisíce.','Rozděl','na','stejné díly. Kolik je v jednom dílu?','Jaký je zbytek po dělení','Jaká je hodnota číslice','v čísle','Které číslo má','Které číslo je větší?','Které desetinné číslo se rovná zlomku na obrázku?','celá','Kolik procent je jedna polovina?','Kolik procent je jedna čtvrtina?','Kolik procent je jedna desetina?','Kolik procent je tři čtvrtiny?','Kolik procent je jedna pětina?','Které číslo je násobkem čísla v rámečku?','Které číslo je prvočíslo?','Jaký je objem kvádru?','Který sloupec je nejvyšší?','Kolik je všeho dohromady?','Dostala ještě','Dostal ještě','Dala kamarádovi','Dal kamarádovi','V každé krabici je','krabicích?','Rozdělí je stejně mezi','děti.','dětí.','Kolik jich dostane každé dítě?','Do jaké třídy chodíš?','Hotovo!','Skoro!','Nevadí, zkusíme to ještě','Matematikánek','Ukaž, co umíš!'];
FRAZE=FRAZE.concat(['Odpověď je','kruh','čtverec','obdélník','trojúhelník','pětiúhelník','šestiúhelník']);
var VAR={
kolikjich:['Kolik jich je?','Kolik jich vidíš?','Spočítej, kolik jich je.','Kolik jich tady je?','Spočítej je všechny.','Kolik jich napočítáš?'],
kolikje:['Kolik je','Kolik vyjde','Spočítej','Vypočítej','Zkus spočítat'],
najdi:['Najdi číslo','Ukaž číslo','Klepni na číslo','Kde je číslo'],
vic:['Kde je víc?','Kde je větší počet?','Kterých je víc?'],
mene:['Kde je méně?','Kde je menší počet?','Kterých je méně?'],
chybi:['Které číslo chybí?','Jaké číslo tady chybí?','Doplň chybějící číslo.'],
tvar:['Jaký je to tvar?','Co je to za tvar?','Jak se tenhle tvar jmenuje?'],
hodin:['Kolik je hodin?','Kolik hodin ukazují hodiny?','Jaký je čas na hodinách?'],
stran:['Kolik má stran?','Kolik stran to má?','Spočítej strany. Kolik jich je?'],
chvala:['Správně!','Skvěle!','Výborně!','Šikulka!','Bezva!','Paráda!','Pěkně!','Tak je to správně!','Hurá, to je ono!','Ty to umíš!','Přesně tak!','Tleskám ti!'],
nevadi:['Nevadí, zkusíme to ještě','To nevadí, zkus to znovu','Skoro! Zkusíme to ještě jednou','Chybička se stane, zkus to znovu','Nevadí, příště to půjde','Pomalu a v klidu, zkusíme to znovu'],
hotovo:['Hotovo!','Máš to za sebou!','Lekce splněna!','Povedlo se!','Úžasné!'],
skoro:['Skoro!','Příště to dáš!','Zkus to ještě jednou!','Už to skoro umíš!']};
var CHVALA=VAR.chvala;
function V(k){var l=VAR[k];return l[Math.floor(Math.random()*l.length)];}
for(var vk in VAR)FRAZE=FRAZE.concat(VAR[vk]);
var DNYP=['pondělí','úterý','středě','čtvrtku','pátku','sobotě','neděli'],DNYV=['pondělím','úterým','středou','čtvrtkem','pátkem','sobotou','nedělí'];
var MESP=['lednu','únoru','březnu','dubnu','květnu','červnu','červenci','srpnu','září','říjnu','listopadu','prosinci'],MESV=['lednem','únorem','březnem','dubnem','květnem','červnem','červencem','srpnem','zářím','říjnem','listopadem','prosincem'];
FRAZE=FRAZE.concat(['Které číslo je za číslem','Které číslo je před číslem','Kolik je dvojnásobek čísla','Kolik je polovina čísla','Jaký den je po','Jaký den je před','Který měsíc je po','Který měsíc je před','Co patří na další místo?','Co sem nepatří?','Které číslo ukazuje šipka?','Jaký je průměr čísel','Jaký je tento úhel?','Jaké jsou souřadnice bodu?','Kolik je součet zlomků?','deset procent z čísla','dvacet procent z čísla','dvacet pět procent z čísla','padesát procent z čísla','sedmdesát pět procent z čísla','na druhou','na třetí','Jaký je největší společný dělitel čísel','Jaký je nejmenší společný násobek čísel','iks','sešity stojí','korun. Kolik stojí','sešitů?','Jaký je obsah trojúhelníku?','Jaký je průměr kružnice, když poloměr je','Jaký je poloměr kružnice, když průměr je','na desetiny.','na celá čísla.','na desetisíce.','na statisíce.']);
var TRIDY=[
{n:1,t:"1. třída",tema:"🌼 Louka čísel",u:[
["a1", "Počítáme", "🍎", ["Počítej předměty a na každý klepni. Poslední číslo ti řekne, kolik jich je.", "Počítej pomalu, po jednom, nic nevynechej a nepočítej nic dvakrát.", "Tip: Předměty si ukazuj prstem, tak se nespleteš."]],
["a2", "Do deseti", "🔟", ["Deset je počet všech prstů na rukou. Čísla od nuly do deseti jdou za sebou jako schody.", "Číslo o jedna větší je další schod. Za pětkou je šestka a před osmičkou je sedmička.", "Tip: Když si nejsi jistý, počítej od začátku po prstech."]],
["a3", "Víc a míň", "⚖️", ["Kde je víc předmětů, tam je větší počet. Kde je jich míň, tam je menší počet.", "Počty můžeš porovnat dvojicemi. Spáruj předměty z obou skupin a uvidíš, ve které skupině zbyly.", "Tip: Skupina, které zbyly předměty navíc, má víc."]],
["a4", "Sčítání", "➕", ["Sčítat znamená přidávat. Když ke dvěma jablkům přidáme tři jablka, máme pět jablek.", "Začni větším číslem a dopočítej druhé po jedné. K pěti a třem počítej šest, sedm, osm.", "Tip: Na obrázku spočítej všechno dohromady. Výsledek je počet všech předmětů."]],
["a5", "Odčítání", "➖", ["Odčítat znamená ubírat. Když z pěti jablek tři ubereme, zůstanou dvě jablka.", "Odškrtnuté předměty už nepočítej. Spočítej jen ty, které zůstaly.", "Tip: Odčítání je opak sčítání. Když dva plus tři je pět, tak pět minus tři jsou dvě."]],
["a6", "Větší, menší", "🔀", ["Znaménko větší nebo menší je jako zobáček. Otevřený zobáček míří k většímu číslu.", "Když jsou čísla stejná, píšeme rovnítko. Pět a pět se rovná.", "Tip: Zobáček chce sníst větší číslo, proto je otevřený k němu."]],
["a7", "Řady čísel", "🪜", ["V řadě čísel se čísla mění pořád stejně. Zjisti, o kolik, a doplň chybějící číslo.", "Podívej se na dvě čísla vedle sebe a zjisti, o kolik se liší. Pak stejně pokračuj.", "Tip: Když čísla ubývají, odčítáš. Když přibývají, přičítáš."]],
["a8", "Doplň do 10", "🧩", ["Doplnit do deseti znamená najít číslo, které k danému číslu přidáme, abychom dostali deset.", "Třeba k sedmi chybí tři, protože sedm a tři je deset. Pomáhají prsty na rukou.", "Tip: Dvojice do deseti jsou jedna a devět, dvě a osm, tři a sedm, čtyři a šest, pět a pět."]],
["a9", "Tvary", "🔷", ["Kruh je kulatý a nemá rohy. Čtverec má čtyři stejné strany. Obdélník má čtyři strany a protější jsou stejné. Trojúhelník má tři strany.", "Spočítej strany a rohy. Tři strany má trojúhelník, čtyři strany má čtverec nebo obdélník.", "Tip: Čtverec je speciální obdélník, který má všechny strany stejně dlouhé."]],
["a10", "Do dvaceti", "🎯", ["Když přesáhneš deset, nejdřív doplň do deseti a zbytek přidej. Osm plus pět je osm plus dvě a ještě tři, to je třináct.", "Čísla od jedenácti do devatenácti mají jednu desítku a několik jednotek. Třináct je deset a tři.", "Tip: Dvacet jsou dvě desítky."]],
["a11", "Hodiny", "🕒", ["Malá ručička ukazuje hodiny a velká ručička minuty. Když velká ručička míří nahoru, je celá hodina.", "Podívej se, na kterém čísle je malá ručička. To je hodina. Když velká ručička ukazuje dolů, je půl hodiny.", "Tip: Velká ručička nahoře znamená celou hodinu a dole znamená půl hodiny."]],
["a12", "Příběhy", "📖", ["Pozorně si přečti příběh. Zjisti, jestli se něco přidává, nebo ubírá, a pak spočítej výsledek.", "Když se přidává, sčítej. Když se ubírá, odčítej.", "Tip: Slovo dostal znamená sčítání. Slova dal a zbylo znamenají odčítání."]],
["a13", "Před a za", "🚏", ["Číslo před je o jedna menší a číslo za je o jedna větší. Před pěti je čtyři a za pěti je šest.", "Čísla stojí v řadě za sebou jako děti ve frontě. Každé má souseda před sebou a za sebou.", "Tip: Když jdeš dopředu, přičítáš jedna, a když jdeš zpátky, odčítáš jedna."]],
["a14", "Dvojnásobek", "👯", ["Dvojnásobek znamená dvakrát tolik. Dvojnásobek tří jsou tři a tři, to je šest.", "Polovina je jedna ze dvou stejných částí. Polovina ze šesti jsou tři.", "Tip: Polovina je opak dvojnásobku. Dvojnásobek tří je šest a polovina šesti je tři."]],
["a15", "Tři sčítance", "➕", ["Můžeš sčítat i tři čísla. Dvě plus tři plus čtyři spočítáš po dvou: dva plus tři je pět a pět plus čtyři je devět.", "Nejdřív sečti první dvě čísla a k výsledku přidej třetí.", "Tip: Začni dvojicí, která se ti sčítá nejsnáz, třeba dohromady deset."]],
["a16", "Chybí číslo", "❓", ["Někdy neznáme jedno číslo ve sčítání. Dvě plus kolik je pět? Chybí tři.", "Od celku odeber číslo, které už znáš. Pět minus dvě jsou tři.", "Tip: Chybějící číslo najdeš odčítáním od výsledku."]],
["a17", "Dny v týdnu", "📅", ["Týden má sedm dnů: pondělí, úterý, středa, čtvrtek, pátek, sobota a neděle.", "Po pondělí je úterý a po neděli začíná zase pondělí. Víkend je sobota a neděle.", "Tip: Pracovních dnů je pět a víkendových dnů jsou dva."]],
["a18", "Co sem patří", "🧠", ["Najdi, co se opakuje. Obrázky v řadě se často střídají pořád stejně.", "Když máš najít, co sem nepatří, všímej si, co mají ostatní společného.", "Tip: Řekni si nahlas, co se v řadě děje, a hned to uvidíš."]]]},
{n:2,t:"2. třída",tema:"🌲 Sčítací les",u:[
["b1", "Čísla do 100", "💯", ["Dvouciferné číslo má desítky a jednotky. Číslo třicet pět má tři desítky a pět jednotek.", "Čísla do sta jdou po desítkách: deset, dvacet, třicet až devadesát. Sto je deset desítek.", "Tip: První číslice je počet desítek a druhá počet jednotek."]],
["b2", "Sčítání do 100", "➕", ["Nejdřív přičti desítky a potom jednotky. Dvacet plus čtyřicet je šedesát, tři plus pět je osm, dohromady šedesát osm.", "Když jednotky přesáhnou deset, vznikne další desítka. Osmnáct plus sedm je osmnáct plus dvě, to je dvacet, a ještě pět, to je pětadvacet.", "Tip: Doplň se na celou desítku a zbytek přidej."]],
["b3", "Odčítání do 100", "➖", ["Odčítej stejně jako sčítáš: nejdřív desítky a potom jednotky.", "Když nejde odečíst jednotky, rozlož si desítku. Třicet dva minus osm je třicet dva minus dvě, to je třicet, a ještě minus šest, to je dvacet čtyři.", "Tip: Výsledek zkontroluj sčítáním. Dvacet čtyři plus osm je třicet dva."]],
["b4", "Násobilka 2, 5, 10", "✖️", ["Násobit znamená sčítat stejná čísla. Třikrát pět je pět plus pět plus pět, to je patnáct.", "Násobky pěti končí vždy nulou nebo pětkou. Násobky desíti končí vždy nulou.", "Tip: Dvakrát je dvojnásobek. Dvakrát sedm je čtrnáct."]],
["b5", "Násobilka 3 a 4", "🔢", ["Třikrát čtyři je čtyři plus čtyři plus čtyři, to je dvanáct. Násobení se dá otočit, čtyřikrát tři je také dvanáct.", "Čtyřikrát je dvakrát dvakrát. Čtyřikrát šest je dvakrát dvanáct, to je dvacet čtyři.", "Tip: Řadu trojky si říkej nahlas: tři, šest, devět, dvanáct, patnáct."]],
["b6", "Sudá a lichá", "🎲", ["Sudá čísla se dají rozdělit na dvě stejné části. Končí nulou, dvojkou, čtyřkou, šestkou nebo osmičkou. Ostatní jsou lichá.", "Stačí se podívat na poslední číslici. Třicet osm je sudé, protože končí osmičkou.", "Tip: Sudé předměty se dají spárovat do dvojic, u lichých jeden zbyde."]],
["b7", "Peníze", "💰", ["Platíme korunami. Mince mají hodnotu jedna, dvě, pět, deset, dvacet a padesát korun. Bankovky mají hodnotu sto, dvě stě a pět set korun.", "Hodnoty sčítej. Dvě desetikoruny a jedna pětikoruna je dvacet pět korun.", "Tip: Začni největšími penězi a pak přidávej menší."]],
["b8", "Délka", "📏", ["Délku měříme v centimetrech a v metrech. Jeden metr má sto centimetrů.", "Malé věci měříme v centimetrech, třeba tužku. Velké věci měříme v metrech, třeba pokoj.", "Tip: Dva metry je dvě stě centimetrů."]],
["b9", "Půl a čtvrt", "🕧", ["Půl hodiny je třicet minut. Čtvrt hodiny je patnáct minut.", "Když velká ručička ukazuje dolů, je půl hodiny. Když ukazuje doprava, je patnáct minut po celé. Když ukazuje doleva, je čtyřicet pět minut.", "Tip: Jedna hodina má čtyři čtvrthodiny."]],
["b10", "Příběhy", "📖", ["Přečti příběh a rozhodni, jestli se přidává, ubírá, nebo násobí. Pak spočítej výsledek.", "Když je v každé skupině stejně předmětů, násob. Když se přidává nebo ubírá, sčítej nebo odčítej.", "Tip: Slova v každé krabici prozrazují násobení."]],
["b11", "Dvojnásobek a polovina", "👯", ["Dvojnásobek je dvakrát tolik. Dvojnásobek dvaceti je čtyřicet. Polovina je půl z celku, polovina čtyřiceti je dvacet.", "Dvojnásobek spočítáš sčítáním stejného čísla. Polovinu spočítáš dělením dvěma.", "Tip: Polovina je opak dvojnásobku."]],
["b12", "Číselná osa", "📍", ["Na číselné ose jsou čísla seřazená od nejmenšího po největší. Čím víc doprava, tím je číslo větší.", "Podívej se, kolik dílků je mezi dvěma popsanými čísly. Podle toho zjistíš, o kolik se čísla liší.", "Tip: Počítej dílky od čísla, které znáš."]],
["b13", "Zaokrouhlení na desítky", "🎯", ["Zaokrouhlit znamená najít nejbližší celou desítku. Číslo třicet čtyři je blíž ke třiceti než ke čtyřiceti.", "Když jsou jednotky od nuly do čtyř, zaokrouhlíme dolů. Když jsou od pěti do devíti, zaokrouhlíme nahoru.", "Tip: Pětka zaokrouhluje vždy nahoru."]],
["b14", "Chybí číslo", "❓", ["Někdy neznáme jedno číslo. Dvacet plus kolik je třicet pět? Chybí patnáct.", "Chybějící číslo najdeš tak, že od výsledku odečteš číslo, které znáš.", "Tip: Zkoušku uděláš dosazením. Dvacet plus patnáct je třicet pět."]],
["b15", "Měsíce", "🗓️", ["Rok má dvanáct měsíců: leden, únor, březen, duben, květen, červen, červenec, srpen, září, říjen, listopad a prosinec.", "Po prosinci začíná zase leden a nový rok. Čtyři roční období mají po třech měsících.", "Tip: Zima začíná v prosinci, jaro v březnu, léto v červnu a podzim v září."]],
["b16", "Hodiny po pěti", "⏰", ["Velká ručička ukazuje minuty. Mezi každými dvěma čísly na hodinách uběhne pět minut.", "Když velká ručička ukazuje na trojku, je patnáct minut. Na šestku je třicet minut a na devítku čtyřicet pět.", "Tip: Čísla na hodinách násobíš pěti. Čtyřka znamená dvacet minut."]],
["b17", "Tři sčítance do 100", "➕", ["Při sčítání tří čísel sečti nejdřív první dvě a k výsledku přidej třetí.", "Hledej čísla, která dají dohromady celou desítku. Osm plus dvanáct je dvacet.", "Tip: Pořadí sčítanců můžeš měnit, výsledek je pořád stejný."]],
["b18", "Vzory a logika", "🧠", ["Najdi, co se opakuje. Vzory se často střídají nebo se po několika kusech vracejí na začátek.", "Když máš najít, co sem nepatří, všímej si, co mají ostatní společného.", "Tip: Řekni si vzor nahlas a pokračuj v něm."]]]},
{n:3,t:"3. třída",tema:"⛰️ Hory násobilky",u:[
["c1", "Čísla do 1000", "🏔️", ["Trojciferné číslo má stovky, desítky a jednotky. Číslo čtyři sta dvacet pět má čtyři stovky, dvě desítky a pět jednotek.", "Číslice na prvním místě zleva znamená stovky, na druhém desítky a na třetím jednotky.", "Tip: Tisíc je deset stovek."]],
["c2", "Sčítání do 1000", "➕", ["Sčítej po řádech: stovky se stovkami, desítky s desítkami a jednotky s jednotkami.", "Když v řádu vyjde deset nebo víc, přidej jedna do vyššího řádu. Sto šedesát plus sto čtyřicet je tři sta.", "Tip: Nejdřív si čísla zaokrouhli a odhadni výsledek."]],
["c3", "Odčítání do 1000", "➖", ["Odčítej po řádech a hlídej si, jestli si nemusíš půjčit z vyššího řádu.", "Když nejde odečíst jednotky, rozlož si desítku na deset jednotek. Tři sta minus sedmdesát je dvě stě třicet.", "Tip: Zkoušku uděláš sčítáním. Dvě stě třicet plus sedmdesát je tři sta."]],
["c4", "Násobilka 6 až 10", "✖️", ["Velkou násobilku se nauč po řadách. Když něco zapomeneš, vždy si to můžeš dopočítat sčítáním.", "Sedmkrát osm je padesát šest. Pomůže ti, že pětkrát osm je čtyřicet a dvakrát osm je šestnáct.", "Tip: Devítkou se násobí snadno: součet číslic výsledku je vždy devět."]],
["c5", "Dělení", "➗", ["Dělení je opak násobení. Když víš, že šestkrát čtyři je dvacet čtyři, víš i, že dvacet čtyři děleno čtyřmi je šest.", "Dělit znamená rozdělit na stejné díly. Dvanáct dělíme na tři díly po čtyřech.", "Tip: Když neumíš dělit, hledej v násobilce."]],
["c6", "Dělení se zbytkem", "🧮", ["Když se číslo nedá rozdělit beze zbytku, něco zbude. Sedmnáct děleno pěti je tři a zbytek dva.", "Najdi největší násobek, který se vejde. Pětkrát tři je patnáct, do sedmnácti zbývají dvě.", "Tip: Zbytek je vždy menší než číslo, kterým dělíš."]],
["c7", "Zlomky", "🍕", ["Polovina je jeden ze dvou stejných dílů celku. Třetina je jeden ze tří a čtvrtina jeden ze čtyř stejných dílů.", "Zlomek zapisujeme číslem dole a nahoře. Dole je, na kolik dílů jsme celek rozdělili, a nahoře kolik dílů bereme.", "Tip: Čím víc dílů, tím jsou menší. Čtvrtina je menší než polovina."]],
["c8", "Obvod", "🔲", ["Obvod je součet délek všech stran útvaru. Obvod čtverce spočítáš jako čtyřikrát strana.", "U obdélníku jsou protější strany stejné. Obvod je dvakrát délka plus dvakrát šířka.", "Tip: Obvod je cesta, kterou ujdeš kolem dokola."]],
["c9", "Jednotky", "⚖️", ["Převody si pamatuj: metr má sto centimetrů, kilometr má tisíc metrů, kilogram má tisíc gramů a hodina má šedesát minut.", "Když převádíš na menší jednotku, násobíš. Dva kilometry je dva tisíce metrů.", "Tip: Menší jednotka znamená větší číslo."]],
["c10", "Římské číslice", "🏛️", ["Římské číslice zapisujeme písmeny. Pět je velké ve a deset je velké iks. Menší číslice před větší se odečítá.", "Jedna je jedna čárka, dvě jsou dvě čárky a tři jsou tři čárky. Čtyři je čárka před pětkou a šest je pětka s čárkou.", "Tip: Menší číslice za větší se přičítá, před větší se odečítá."]],
["c11", "Příběhy", "📖", ["Přečti příběh a rozhodni, jestli se přidává, ubírá, násobí, nebo dělí. Pak spočítej výsledek.", "Když se něco rozděluje na stejné díly, dělíme.", "Tip: Zeptej se sám sebe, na co se příběh ptá, a pak vyber počet."]],
["c12", "Pořadí operací", "🎼", ["Násobení a dělení se počítá dřív než sčítání a odčítání. Čtyři plus tři krát dva je čtyři plus šest, to je deset.", "Nejdřív najdi násobení nebo dělení a spočítej ho. Potom dopočítej zbytek zleva doprava.", "Tip: Násobení je silnější než sčítání, proto má přednost."]],
["c13", "Neznámá", "🔍", ["Někdy hledáme neznámé číslo. Sedmkrát kolik je čtyřicet dva? Neznámé číslo je šest.", "Neznámé číslo najdeš opačnou operací. Když něco násobíš, dělíš, a když něco sčítáš, odčítáš.", "Tip: Zkoušku uděláš dosazením."]],
["c14", "Zaokrouhlování", "🎯", ["Zaokrouhlujeme na nejbližší desítku nebo stovku. Číslo čtyři sta šedesát dva zaokrouhlené na stovky je pět set.", "Při zaokrouhlení na stovky se podívej na číslici desítek. Když je pět nebo víc, jdeš nahoru.", "Tip: Zaokrouhlení ti pomůže rychle odhadnout výsledek."]],
["c15", "Zlomek z čísla", "🍕", ["Polovina z deseti je pět, protože deset rozdělíme na dvě stejné části. Třetina z devíti jsou tři.", "Zlomek z čísla spočítáš tak, že číslo vydělíš číslem dole.", "Tip: Čtvrtina ze dvanácti jsou tři, protože dvanáct děleno čtyřmi je tři."]],
["c16", "Obsah čtverce", "🟦", ["Obsah je plocha uvnitř útvaru. Obsah obdélníku spočítáš jako délka krát šířka.", "Čtverec má obě strany stejné, proto je jeho obsah strana krát strana.", "Tip: Obsah měříme ve čtverečních centimetrech."]],
["c17", "Čas v minutách", "⏱️", ["Hodina má šedesát minut. Půl hodiny je třicet minut a čtvrt hodiny je patnáct minut.", "Čas na hodinách čteme po pěti minutách. Velká ručička na čtyřce znamená dvacet minut po celé.", "Tip: Pět minut je jeden dílek na hodinách mezi dvěma čísly."]],
["c18", "Osa do 1000", "📍", ["Na číselné ose jsou čísla seřazená od nejmenšího po největší. Zjisti, o kolik se liší dva dílky.", "Zjisti rozdíl popsaných čísel a vyděl ho počtem dílků. Tak zjistíš velikost jednoho dílku.", "Tip: Šipka mezi dvěma čísly ukazuje číslo, které leží mezi nimi."]],
["c19", "Logické úlohy", "🧠", ["Pozorně hledej pravidlo. Co se opakuje, nebo co mají ostatní věci společného?", "Zkus pravidlo říct slovy a ověř ho na všech předmětech.", "Tip: Logika se trénuje. Čím víc úloh vyřešíš, tím jsou snazší."]]]},
{n:4,t:"4. třída",tema:"🏰 Hrad velikánů",u:[
["d1", "Velká čísla", "🏰", ["Velká čísla čteme po třech číslicích. Každá číslice má hodnotu podle toho, na jakém místě stojí.", "Řády jdou zprava: jednotky, desítky, stovky, tisíce, desetitisíce, statisíce a miliony.", "Tip: Jeden milion je tisíc tisíců."]],
["d2", "Zaokrouhlování", "🎯", ["Když je další číslice menší než pět, zaokrouhlíme dolů. Když je pět nebo víc, zaokrouhlíme nahoru.", "Při zaokrouhlení na stovky se díváš na desítky. Tři sta čtyřicet sedm je zaokrouhleno na tři sta.", "Tip: Pětka vždy zaokrouhluje nahoru."]],
["d3", "Písemné násobení", "✖️", ["Při písemném násobení násobíme číslici po číslici a zbytek přenášíme do vyššího řádu.", "Začni jednotkami. Dvanáctkrát čtyři: čtyřikrát dva je osm, čtyřikrát deset je čtyřicet, dohromady čtyřicet osm.", "Tip: Výsledek si ověř odhadem. Dvanáct je asi deset a desetkrát čtyři je čtyřicet."]],
["d4", "Písemné dělení", "➗", ["Dělíme postupně číslici po číslici zleva a zbytek přenášíme k další číslici.", "Šedesát čtyři děleno čtyřmi: šest děleno čtyřmi je jedna a zbytek dva, dvacet čtyři děleno čtyřmi je šest, výsledek je šestnáct.", "Tip: Zkoušku uděláš násobením. Šestnáctkrát čtyři je šedesát čtyři."]],
["d5", "Zlomky", "🍰", ["Zlomek říká, kolik dílů z celku vezmeme. Dole je počet všech dílů a nahoře počet dílů, které bereme.", "Zlomky se stejným číslem dole porovnáš podle čísla nahoře. Tři osminy jsou víc než dvě osminy.", "Tip: Celek je zlomek, který má nahoře i dole stejné číslo."]],
["d6", "Záporná čísla", "🌡️", ["Záporná čísla jsou menší než nula. Teploměr pod nulou ukazuje mínus.", "Na číselné ose jsou záporná čísla vlevo od nuly. Čím víc doleva, tím je číslo menší.", "Tip: Mínus pět je menší než mínus dvě, protože je dál od nuly doleva."]],
["d7", "Obvod a obsah", "📐", ["Obvod je součet všech stran. Obsah čtverce nebo obdélníku spočítáme jako délka krát šířka.", "Obsah měříme v centimetrech čtverečních. Obdélník tři krát čtyři centimetry má obsah dvanáct čtverečních centimetrů.", "Tip: Obvod je čára kolem, obsah je plocha uvnitř."]],
["d8", "Převody jednotek", "⚖️", ["Kilometr má tisíc metrů, kilogram má tisíc gramů, litr má deset decilitrů a hodina má šedesát minut.", "Při převodu na menší jednotku násobíš, při převodu na větší dělíš.", "Tip: Minuta má šedesát sekund."]],
["d9", "Příběhy", "📖", ["Přečti příběh, rozděl ho na kroky a postupně spočítej všechno, co potřebuješ.", "Nejdřív spočítej první krok. Jeho výsledek použij v dalším kroku.", "Tip: Pomůže ti poznámka nebo obrázek."]],
["d10", "Písemné sčítání", "➕", ["Při písemném sčítání píšeme čísla pod sebe tak, aby stály jednotky pod jednotkami. Sčítáme zprava.", "Když v řádu vyjde deset nebo víc, zapíšeme jednotky a desítku přeneseme do dalšího řádu.", "Tip: Výsledek zkontroluj odčítáním."]],
["d11", "Dělitelnost", "🔭", ["Číslo je dělitelné jiným číslem, když po dělení nezbude nic. Číslo dvanáct je dělitelné třemi, protože dvanáct děleno třemi je čtyři.", "Sudá čísla jsou dělitelná dvěma. Čísla končící nulou nebo pětkou jsou dělitelná pěti.", "Tip: Číslo je dělitelné deseti, když končí nulou."]],
["d12", "Úhly", "📐", ["Úhel vzniká, když se setkají dvě poloprímky. Pravý úhel má devadesát stupňů a vypadá jako roh papíru.", "Ostrý úhel je menší než pravý. Tupý úhel je větší než pravý. Přímý úhel je rovná čára a má sto osmdesát stupňů.", "Tip: Roh papíru ti pomůže poznat pravý úhel."]],
["d13", "Souřadnice", "🗺️", ["Souřadnice určují polohu bodu v mřížce. Nejdřív čteme číslo vodorovně a potom svisle.", "Z bodu jdi dolů na vodorovnou osu a doleva na svislou osu a přečti obě čísla.", "Tip: Pořadí je důležité. První číslo je doprava, druhé nahoru."]],
["d14", "Průměr", "📊", ["Aritmetický průměr spočítáš tak, že čísla sečteš a vydělíš jejich počtem. Průměr čísel dva, čtyři a šest je čtyři.", "Průměr leží vždy mezi nejmenším a největším číslem.", "Tip: Průměr je číslo, které by měla všechna čísla, kdyby byla stejná."]],
["d15", "Pořadí operací", "🎼", ["Nejdřív počítáme násobení a dělení, potom sčítání a odčítání. Pak jdeme zleva doprava.", "Dvanáct minus dva krát pět je dvanáct minus deset, to je dvě.", "Tip: Podtrhni si násobení a dělení a spočítej je jako první."]],
["d16", "Neznámá a rovnice", "🔍", ["Neznámé číslo hledáme opačnou operací. Když je číslo odečtené, přičteš ho. Když je násobené, vydělíš ho.", "Dvanáct minus kolik je pět? Neznámé číslo je sedm.", "Tip: Zkoušku uděláš dosazením zpět do příkladu."]],
["d17", "Číselná osa", "📍", ["Číselná osa nám ukazuje, kde číslo leží. Zjisti, o kolik se čísla liší, a podle toho najdi chybějící.", "Podívej se na dva známé body a dopočítej, kolik dílků je mezi nimi.", "Tip: Velká čísla na ose si zaokrouhli, abys odhadl správnou polohu."]]]},
{n:5,t:"5. třída",tema:"🚀 Vesmír zlomků",u:[
["e1", "Desetinná čísla", "🪐", ["Desetinná čárka odděluje celé části od desetin a setin. Číslo nula celá pět je půl.", "První číslice za čárkou jsou desetiny a druhá setiny. Nula celá dvacet pět je dvacet pět setin.", "Tip: Desetinná čísla porovnáváš nejdřív podle celých částí a potom podle číslic za čárkou."]],
["e2", "Sčítání desetin", "➕", ["Desetinná čísla sčítáme tak, že čárku píšeme pod čárku a sčítáme jako obyčejná čísla.", "Chybějící místa doplň nulou. Dvě celé pět plus nula celá pět je tři celé nula.", "Tip: Čárka ve výsledku stojí pod ostatními čárkami."]],
["e3", "Zlomky a desetiny", "🌗", ["Jedna polovina je nula celá pět, jedna čtvrtina je nula celá dvacet pět a jedna desetina je nula celá jedna.", "Zlomek na desetinné číslo převedeš dělením. Jedna děleno čtyřmi je nula celá dvacet pět.", "Tip: Tři čtvrtiny jsou nula celá sedmdesát pět."]],
["e4", "Procenta", "💯", ["Procento je setina celku. Padesát procent je polovina a pětadvacet procent je čtvrtina.", "Sto procent je celek. Deset procent je jedna desetina.", "Tip: Dvacet procent je jedna pětina."]],
["e5", "Násobky", "🔭", ["Násobek čísla dostaneš, když ho vynásobíš jiným přirozeným číslem. Prvočíslo je dělitelné jen jedničkou a samo sebou.", "Násobky šestky jsou šest, dvanáct, osmnáct, čtyřiadvacet a tak dále.", "Tip: Dvojka je jediné sudé prvočíslo."]],
["e6", "Velká čísla", "🛰️", ["Velká čísla násobíme a dělíme postupně po řádech a výsledek si zkontrolujeme odhadem.", "Při odhadu zaokrouhli čísla. Čtyři sta dvacet krát tři je asi čtyři sta krát tři, to je tisíc dvě stě.", "Tip: Když výsledek dává nesmysl, zkontroluj, jestli jsi nepřeskočil nulu."]],
["e7", "Objem", "📦", ["Objem kvádru spočítáme jako délka krát šířka krát výška.", "Objem měříme v krychlových centimetrech. Kvádr dva krát tři krát čtyři centimetry má objem čtyřiadvacet krychlových centimetrů.", "Tip: Objem říká, kolik krychliček se do kvádru vejde."]],
["e8", "Grafy", "📊", ["Sloupcový graf ukazuje počty. Čím je sloupec vyšší, tím je počet větší.", "Přečti si pod sloupcem, co znamená, a podle výšky zjisti počet.", "Tip: Když chceš celkový počet, sečti všechny sloupce."]],
["e9", "Příběhy", "📖", ["Slovní úloha může mít více kroků. Nejdřív spočítej první část a potom navazuj dál.", "Zapiš si mezivýsledek, než půjdeš na další krok.", "Tip: Na konci zkontroluj, jestli výsledek dává smysl."]],
["e10", "Sčítání zlomků", "🍰", ["Zlomky se stejným číslem dole sčítáme tak, že sečteme čísla nahoře. Jedna pětina plus dvě pětiny jsou tři pětiny.", "Číslo dole zůstává stejné, protože díly mají stejnou velikost.", "Tip: Čísla dole nesčítej."]],
["e11", "Procenta z čísla", "💯", ["Padesát procent z čísla je jeho polovina. Dvacet pět procent je čtvrtina a deset procent je desetina.", "Deset procent spočítáš dělením deseti. Dvacet procent je dvakrát deset procent.", "Tip: Sto procent je celé číslo."]],
["e12", "Násobení desetinných", "✖️", ["Když desetinné číslo násobíš deseti, posune se čárka o jedno místo doprava. Při násobení stem o dvě místa.", "Když ho dělíš deseti, posune se čárka o jedno místo doleva.", "Tip: Tři celé čtyři krát deset je třicet čtyři."]],
["e13", "Odčítání desetin", "➖", ["Desetinná čísla odčítáme tak, že čárku píšeme pod čárku a odčítáme jako obyčejná čísla.", "Chybějící místa doplň nulou. Pět celých nula minus dvě celé tři je dvě celé sedm.", "Tip: Výsledek zkontroluj sčítáním."]],
["e14", "Zaokrouhlení desetinných", "🎯", ["Desetinné číslo zaokrouhlujeme podle další číslice. Když je menší než pět, číslice zůstane stejná, jinak se zvětší o jedna.", "Tři celé čtyřicet sedm setin zaokrouhlené na desetiny je tři celé pět.", "Tip: Na celá čísla se dívej na první desetinu."]],
["e15", "Úhly a obsahy", "📐", ["Trojúhelník má součet všech úhlů sto osmdesát stupňů. Obsah trojúhelníku spočítáš jako základna krát výška děleno dvěma.", "Úhly poznáš podle velikosti: ostrý, pravý, tupý a přímý.", "Tip: Trojúhelník je polovina obdélníku se stejnou základnou a výškou."]],
["e16", "Průměr", "📊", ["Průměr zjistíme sečtením všech čísel a vydělením jejich počtem.", "Průměr tří čísel dostaneš tak, že součet vydělíš třemi.", "Tip: Průměr leží mezi nejmenším a největším číslem."]]]},
{n:6,t:"6. třída",tema:"🌌 Galaxie matematiky",u:[
["f1", "Celá čísla", "➕", ["Celá čísla jsou kladná, záporná a nula. Sčítání záporného čísla je jako odčítání a odčítání záporného čísla je jako sčítání.", "Minus před závorkou se záporným číslem se mění v plus. Pět minus minus tři je pět plus tři, to je osm.", "Tip: Na číselné ose se pohybuj doprava při sčítání a doleva při odčítání."]],
["f2", "NSD a NSN", "🔢", ["Největší společný dělitel je největší číslo, kterým jsou dělitelná obě čísla. Nejmenší společný násobek je nejmenší číslo, které je násobkem obou.", "Pro dvanáct a osmnáct je největší společný dělitel šest a nejmenší společný násobek je třicet šest.", "Tip: Společné dělitele najdeš rozkladem na součin prvočísel."]],
["f3", "Mocniny", "⚡", ["Mocnina znamená násobení stejného čísla. Tři na druhou je tři krát tři, to je devět.", "Dva na třetí je dva krát dva krát dva, to je osm.", "Tip: Druhá mocnina je obsah čtverce o dané straně."]],
["f4", "Rovnice", "⚖️", ["Rovnice je zápis, ve kterém hledáme neznámé číslo. Obě strany musí zůstat stejné.", "Co uděláš na jedné straně, musíš udělat i na druhé. Iks plus pět se rovná dvanáct, proto iks je sedm.", "Tip: Zkoušku uděláš dosazením za neznámou."]],
["f5", "Přímá úměra", "💸", ["Když je jedna věc dvakrát větší, je dvakrát větší i druhá. Tři sešity stojí devadesát korun, jeden sešit stojí třicet.", "Nejdřív zjisti, kolik stojí jeden kus. Potom ho vynásob počtem kusů.", "Tip: Cena jednoho kusu je klíč k celé úloze."]],
["f6", "Obsah trojúhelníku", "🔺", ["Obsah trojúhelníku je základna krát výška děleno dvěma. Trojúhelník je polovina obdélníku.", "Výška je kolmá vzdálenost od základny k protějšímu vrcholu.", "Tip: Základna šest a výška čtyři dává obsah dvanáct."]],
["f7", "Kruh a kružnice", "⭕", ["Poloměr je vzdálenost od středu ke kružnici. Průměr je dvojnásobek poloměru.", "Průměr vede přes střed z jednoho konce kružnice na druhý.", "Tip: Poloměr je polovina průměru."]],
["f8", "Desetinná čísla", "🔟", ["Při práci s desetinnými čísly hlídej čárku. Násobení deseti ji posune doprava, dělení deseti doleva.", "Při sčítání a odčítání píšeme čárku pod čárku.", "Tip: Odhadni výsledek před výpočtem."]],
["f9", "Pořadí operací", "🎼", ["V příkladu nejdřív počítáme násobení a dělení a potom sčítání a odčítání.", "Při dvou násobeních počítáš každé zvlášť a pak je sečteš nebo odečteš.", "Tip: Zapiš si mezivýsledky pod sebe."]],
["f10", "Příběhy", "📖", ["Víckrokové úlohy rozděl na kroky. Nejdřív zjisti, co máš spočítat, a pak kroky seřaď.", "Mezivýsledky si zapisuj. Výsledek zkontroluj, jestli dává smysl.", "Tip: Pomůže obrázek nebo tabulka."]]]}
];
TRIDY=TRIDY.concat([{"n":7,"t":"7. třída","tema":"Poměry a algebra","u":[["g1","Poměr","⚖️",["Poměr a:b porovnává dvě veličiny.","Obě části poměru násobíme stejným číslem.","Tip: 2:3 = 4:6."]],["g2","Procenta","💯",["Procento je jedna setina.","Deset procent získáš dělením deseti.","Tip: nejprve vypočti jedno procento."]],["g3","Přímá úměrnost","📈",["Při přímé úměrnosti je podíl veličin konstantní.","Dvojnásobek množství stojí dvojnásobek ceny.","Tip: zjisti cenu jedné jednotky."]]]},{"n":8,"t":"8. třída","tema":"Mocniny a geometrie","u":[["h1","Druhá odmocnina","√",["Odmocnina z druhé mocniny nezáporného čísla je původní číslo.","Například odmocnina z 49 je 7.","Tip: použij násobilku."]],["h2","Pythagorova věta","📐",["V pravoúhlém trojúhelníku platí a²+b²=c².","Přepona je nejdelší strana.","Tip: sečti druhé mocniny odvěsen."]],["h3","Lineární rovnice","✏️",["Na obou stranách rovnice provádíme stejné operace.","Neznámou izolujeme na jedné straně.","Tip: výsledek dosaď do rovnice."]]]},{"n":9,"t":"9. třída","tema":"Funkce a statistika","u":[["i1","Lineární funkce","📊",["Lineární funkce má tvar y=ax+b.","Pro dané x vypočítáme y dosazením.","Tip: nejprve násob, potom přičti."]],["i2","Soustavy rovnic","🧩",["Soustava hledá hodnoty splňující obě rovnice.","Sečtením rovnic lze odstranit jednu neznámou.","Tip: zkontroluj obě rovnice."]],["i3","Pravděpodobnost","🎲",["U stejně pravděpodobných výsledků dělíme počet příznivých výsledků počtem všech.","Pravděpodobnost leží mezi nulou a jednou.","Tip: při výpočtu procent násob stem."]]]}]);
([[7,"g4","Zlomky","🍕","Zlomky se stejným jmenovatelem sčítáme sečtením čitatelů.","Jmenovatel zůstává stejný.","Tip: výsledek zkrať, pokud to jde."],[7,"g5","Nepřímá úměrnost","⏳","Při nepřímé úměrnosti je součin veličin konstantní.","Dvakrát více pracovníků zvládne stejnou práci za polovinu času.","Tip: vynásob původní počet pracovníků časem."],[7,"g6","Měřítko mapy","🗺️","Měřítko 1:n znamená, že jedna jednotka na mapě odpovídá n jednotkám ve skutečnosti.","Při převodu používej stejné jednotky.","Tip: 100 000 cm je jeden kilometr."],[8,"h4","Výrazy","📝","Číselnou hodnotu výrazu získáš dosazením za proměnnou.","Nejprve počítej mocniny a násobení.","Tip: záporné číslo dosazuj do závorky."],[8,"h5","Kruh","⭕","Obsah kruhu je πr².","Obvod kruhu je 2πr.","Tip: poloměr je polovina průměru."],[8,"h6","Válec","🥫","Objem válce je πr²v.","Obsah podstavy násobíme výškou.","Tip: výsledek objemu je v krychlových jednotkách."],[9,"i4","Podobnost","📐","Podobné útvary mají odpovídající úhly stejné a strany ve stejném poměru.","Koeficient podobnosti násobí délky.","Tip: vypočti poměr odpovídajících stran."],[9,"i5","Jehlan","🔺","Objem jehlanu je třetina součinu obsahu podstavy a výšky.","U čtvercové podstavy je obsah a².","Tip: nezapomeň dělit třemi."],[9,"i6","Medián","📊","Medián je prostřední hodnota seřazených dat.","Při sudém počtu hodnot je medián průměr dvou prostředních.","Tip: nejprve seřaď čísla."]]).forEach(function(t){TRIDY[t[0]-1].u.push([t[1],t[2],t[3],t.slice(4)]);});
FRAZE=FRAZE.concat([
  "ku",
  "se rovná",
  "ku kolika",
  "procent z čísla",
  "Jeden sešit stojí",
  "korun. Kolik korun stojí",
  "sešitů?",
  "Druhá odmocnina z čísla",
  "Odvěsny mají",
  "a",
  "centimetrů. Jak dlouhá je přepona v centimetrech?",
  "krát iks plus",
  "Urči iks.",
  "ypsilon se rovná",
  "krát iks",
  "iks se rovná",
  "Urči ypsilon.",
  "iks plus ypsilon se rovná",
  "iks minus ypsilon se rovná",
  "V sáčku je",
  "červených a",
  "modrých kuliček. Jaká je pravděpodobnost červené v procentech?",
  "lomeno",
  "doplň čitatel",
  "pracovníků pracuje",
  "hodin. Za kolik hodin práci zvládne",
  "stejně výkonných pracovníků?",
  "Měřítko jedna ku",
  "Kolik kilometrů odpovídá",
  "centimetrům?",
  "krát iks na druhou plus",
  "pro iks rovno",
  "Obsah kruhu s poloměrem",
  "centimetrů je kolikrát pí centimetrů čtverečních?",
  "Válec má poloměr",
  "centimetrů, výška",
  "centimetrů. Objem je kolikrát pí centimetrů krychlových?",
  "Strana měří",
  "centimetrů. Zvětši ji v poměru",
  "ku jedné. Jaká je nová délka v centimetrech?",
  "Jehlan: čtvercová podstava",
  "centimetrů. Jaký je objem v centimetrech krychlových?",
  "Medián",
  "milion",
  "miliony",
  "milionů",
  "čárka"
]);
function vsechnyZvuky(){var o={};function p(t){o['T:'+t]=t;}
var i,j,k;for(i=0;i<100;i++)p(i<20?CISLA19[i]:DESET[Math.floor(i/10)]+(i%10?' '+CISLA19[i%10]:''));
for(i=1;i<10;i++){p(STA[i]);p(TIS[i]);}
FRAZE.forEach(p);CHVALA.forEach(p);
TRIDY.forEach(function(t){t.u.forEach(function(u){u[3].forEach(p);});});
DES.forEach(function(f){p(f+' a');});JED.forEach(function(f){p(f+'?');});
for(var key in UJ){UJ[key].forEach(function(f){p(f+'?');});p('Kolik '+UJ[key][2]+' je');}
VYR.forEach(function(v){v.forEach(function(f){p(f+'.');});JMENA.forEach(function(m){p('Kolik '+v[2]+' má '+m.n+' teď?');p('Kolik '+v[2]+' zbylo '+m.d+'?');});p('Kolik '+v[2]+' je celkem ve');});
JMENA.forEach(function(m){p(m.n+' má');p(m.n+' měl'+(m.z?'a':''));});
DNYP.forEach(function(x){p(x+'?');});DNYV.forEach(function(x){p(x+'?');});MESP.forEach(function(x){p(x+'?');});MESV.forEach(function(x){p(x+'?');});
return o;}
if(typeof module!='undefined')module.exports={vsechnyZvuky:vsechnyZvuky};

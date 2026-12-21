var CISLA19=['nula','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset','jedenáct','dvanáct','třináct','čtrnáct','patnáct','šestnáct','sedmnáct','osmnáct','devatenáct'];
var DESET=['','','dvacet','třicet','čtyřicet','padesát','šedesát','sedmdesát','osmdesát','devadesát'];
var STA=['','sto','dvě stě','tři sta','čtyři sta','pět set','šest set','sedm set','osm set','devět set'];
var TIS=['','tisíc','dva tisíce','tři tisíce','čtyři tisíce','pět tisíc','šest tisíc','sedm tisíc','osm tisíc','devět tisíc'];
function dvojice(n){return n<20?CISLA19[n]:DESET[Math.floor(n/10)]+(n%10?' '+CISLA19[n%10]:'');}
function casti(n){if(n<0||n>9999||n%1)return null;var r=[];if(n>=1000)r.push(TIS[Math.floor(n/1000)]);var z=n%1000;if(z>=100)r.push(STA[Math.floor(z/100)]);var d=z%100;if(d>0||r.length==0)r.push(dvojice(d));return r;}
function SK(n,f){return n==1?f[0]:(n>=2&&n<=4)?f[1]:f[2];}
var OPW={'+':'plus','−':'minus','×':'krát',':':'děleno'};
var DES=['desítka','desítky','desítek'],JED=['jednotka','jednotky','jednotek'];
var VYR=[['jablko','jablka','jablek'],['kulička','kuličky','kuliček'],['bonbon','bonbony','bonbonů'],['samolepka','samolepky','samolepek'],['auto','auta','aut'],['pastelka','pastelky','pastelek']];
var JMENA=[{n:'Anička',d:'Aničce',z:1},{n:'Maruška',d:'Marušce',z:1},{n:'Honzík',d:'Honzíkovi',z:0},{n:'Péťa',d:'Péťovi',z:0}];
var UJ={m:['metr','metry','metrů'],cm:['centimetr','centimetry','centimetrů'],mm:['milimetr','milimetry','milimetrů'],dm:['decimetr','decimetry','decimetrů'],km:['kilometr','kilometry','kilometrů'],kg:['kilogram','kilogramy','kilogramů'],g:['gram','gramy','gramů'],h:['hodina','hodiny','hodin'],min:['minuta','minuty','minut'],s:['sekunda','sekundy','sekund'],l:['litr','litry','litrů'],dl:['decilitr','decilitry','decilitrů']};
var CHVALA=['Správně!','Skvěle!','Výborně!','Šikulka!','Bezva!'];
var FRAZE=['Kolik jich je?','Najdi číslo','Kde je víc?','Kde je méně?','Kolik je','plus','minus','krát','děleno','se rovná','kolik','a','Které znaménko patří doprostřed?','Které číslo chybí?','Jaký je to tvar?','Kolik má stran?','Kolik je hodin?','Které číslo je sudé?','Které číslo je liché?','Kolik korun je to dohromady?','Jaký je obvod čtverce?','Jaký je obvod obdélníku?','Jaký je obsah čtverce?','Jaký je obsah obdélníku?','Jaká část je vybarvená?','Které číslo je zapsané římskými číslicemi?','Zaokrouhli','na desítky.','na stovky.','na tisíce.','Rozděl','na','stejné díly. Kolik je v jednom dílu?','Jaký je zbytek po dělení','Jaká je hodnota číslice','v čísle','Které číslo má','Které číslo je větší?','Které desetinné číslo se rovná zlomku na obrázku?','celá','Kolik procent je jedna polovina?','Kolik procent je jedna čtvrtina?','Kolik procent je jedna desetina?','Kolik procent je tři čtvrtiny?','Kolik procent je jedna pětina?','Které číslo je násobkem čísla v rámečku?','Které číslo je prvočíslo?','Jaký je objem kvádru?','Který sloupec je nejvyšší?','Kolik je všeho dohromady?','Dostala ještě','Dostal ještě','Dala kamarádovi','Dal kamarádovi','V každé krabici je','krabicích?','Rozdělí je stejně mezi','děti.','dětí.','Kolik jich dostane každé dítě?','Do jaké třídy chodíš?','Hotovo!','Skoro!','Nevadí, zkusíme to ještě','Matematikánek','Ukaž, co umíš!'];
var TRIDY=[
{n:1,t:'1. třída',tema:'🌼 Louka čísel',u:[
['a1','Počítáme','🍎','Počítej předměty a na každý klepni. Poslední číslo ti řekne, kolik jich je.'],
['a2','Do deseti','🔟','Deset je počet všech prstů na rukou. Počítej po jednom a nic nevynech.'],
['a3','Víc a míň','⚖️','Kde je víc předmětů, tam je větší počet. Kde je jich míň, tam je menší počet.'],
['a4','Sčítání','➕','Sčítat znamená přidávat. Když ke dvěma jablkům přidáme tři jablka, máme pět jablek.'],
['a5','Odčítání','➖','Odčítat znamená ubírat. Když z pěti jablek tři ubereme, zůstanou dvě jablka.'],
['a6','Větší, menší','🔀','Znaménko větší nebo menší je jako zobáček. Otevřený zobáček míří k většímu číslu.'],
['a7','Řady čísel','🪜','V řadě čísel se čísla mění pořád stejně. Zjisti, o kolik, a doplň chybějící číslo.'],
['a8','Doplň do 10','🧩','Doplnit do deseti znamená najít číslo, které k danému číslu přidáme, abychom dostali deset.'],
['a9','Tvary','🔷','Kruh je kulatý. Čtverec má čtyři stejné strany. Obdélník má čtyři strany a protější jsou stejné. Trojúhelník má tři strany.'],
['a10','Do dvaceti','🎯','Když přesáhneš deset, nejdřív doplň do deseti a zbytek přidej. Osm plus pět je osm plus dvě a ještě tři, to je třináct.'],
['a11','Hodiny','🕒','Malá ručička ukazuje hodiny a velká ručička minuty. Když velká ručička míří nahoru, je celá hodina.'],
['a12','Příběhy','📖','Pozorně si přečti příběh. Zjisti, jestli se něco přidává, nebo ubírá, a pak spočítej výsledek.']]},
{n:2,t:'2. třída',tema:'🌲 Sčítací les',u:[
['b1','Čísla do 100','💯','Dvouciferné číslo má desítky a jednotky. Číslo třicet pět má tři desítky a pět jednotek.'],
['b2','Sčítání do 100','➕','Nejdřív přičti desítky a potom jednotky. Dvacet plus čtyřicet je šedesát, tři plus pět je osm, dohromady šedesát osm.'],
['b3','Odčítání do 100','➖','Odčítej stejně jako sčítáš: nejdřív desítky a potom jednotky.'],
['b4','Násobilka 2, 5, 10','✖️','Násobit znamená sčítat stejná čísla. Třikrát pět je pět plus pět plus pět, to je patnáct.'],
['b5','Násobilka 3 a 4','🔢','Třikrát čtyři je čtyři plus čtyři plus čtyři, to je dvanáct. Násobení se dá otočit, čtyřikrát tři je také dvanáct.'],
['b6','Sudá a lichá','🎲','Sudá čísla se dají rozdělit na dvě stejné části. Končí nulou, dvojkou, čtyřkou, šestkou nebo osmičkou. Ostatní jsou lichá.'],
['b7','Peníze','💰','Platíme korunami. Mince mají hodnotu jedna, dvě, pět, deset, dvacet a padesát korun. Bankovky mají hodnotu sto, dvě stě a pět set korun.'],
['b8','Délka','📏','Délku měříme v centimetrech a v metrech. Jeden metr má sto centimetrů.'],
['b9','Půl a čtvrt','🕧','Půl hodiny je třicet minut. Čtvrt hodiny je patnáct minut.'],
['b10','Příběhy','📖','Přečti příběh a rozhodni, jestli se přidává, ubírá, nebo násobí. Pak spočítej výsledek.']]},
{n:3,t:'3. třída',tema:'⛰️ Hory násobilky',u:[
['c1','Čísla do 1000','🏔️','Trojciferné číslo má stovky, desítky a jednotky. Číslo čtyři sta dvacet pět má čtyři stovky, dvě desítky a pět jednotek.'],
['c2','Sčítání do 1000','➕','Sčítej po řádech: stovky se stovkami, desítky s desítkami a jednotky s jednotkami.'],
['c3','Odčítání do 1000','➖','Odčítej po řádech a hlídej si, jestli si nemusíš půjčit z vyššího řádu.'],
['c4','Násobilka 6 až 10','✖️','Velkou násobilku se nauč po řadách. Když něco zapomeneš, vždy si to můžeš dopočítat sčítáním.'],
['c5','Dělení','➗','Dělení je opak násobení. Když víš, že šestkrát čtyři je dvacet čtyři, víš i, že dvacet čtyři děleno čtyřmi je šest.'],
['c6','Dělení se zbytkem','🧮','Když se číslo nedá rozdělit beze zbytku, něco zbude. Sedmnáct děleno pěti je tři a zbytek dva.'],
['c7','Zlomky','🍕','Polovina jsou dvě stejné části z celku. Třetina jsou tři stejné části a čtvrtina čtyři stejné části.'],
['c8','Obvod','🔲','Obvod je součet délek všech stran útvaru. Obvod čtverce spočítáš jako čtyřikrát strana.'],
['c9','Jednotky','⚖️','Převody si pamatuj: metr má sto centimetrů, kilometr má tisíc metrů, kilogram má tisíc gramů a hodina má šedesát minut.'],
['c10','Římské číslice','🏛️','Římské číslice zapisujeme písmeny. Pět je velké ve a deset je velké iks. Menší číslice před větší se odečítá.'],
['c11','Příběhy','📖','Přečti příběh a rozhodni, jestli se přidává, ubírá, násobí, nebo dělí. Pak spočítej výsledek.']]},
{n:4,t:'4. třída',tema:'🏰 Hrad velikánů',u:[
['d1','Velká čísla','🏰','Velká čísla čteme po třech číslicích. Každá číslice má hodnotu podle toho, na jakém místě stojí.'],
['d2','Zaokrouhlování','🎯','Když je další číslice menší než pět, zaokrouhlíme dolů. Když je pět nebo víc, zaokrouhlíme nahoru.'],
['d3','Písemné násobení','✖️','Při písemném násobení násobíme číslici po číslici a zbytek přenášíme do vyššího řádu.'],
['d4','Písemné dělení','➗','Dělíme postupně číslici po číslici zleva a zbytek přenášíme k další číslici.'],
['d5','Zlomky','🍰','Zlomek říká, kolik dílů z celku vezmeme. Dole je počet všech dílů a nahoře počet dílů, které bereme.'],
['d6','Záporná čísla','🌡️','Záporná čísla jsou menší než nula. Teploměr pod nulou ukazuje mínus.'],
['d7','Obvod a obsah','📐','Obvod je součet všech stran. Obsah čtverce nebo obdélníku spočítáme jako délka krát šířka.'],
['d8','Převody jednotek','⚖️','Kilometr má tisíc metrů, kilogram má tisíc gramů, litr má deset decilitrů a hodina má šedesát minut.'],
['d9','Příběhy','📖','Přečti příběh, rozděl ho na kroky a postupně spočítej všechno, co potřebuješ.']]},
{n:5,t:'5. třída',tema:'🚀 Vesmír zlomků',u:[
['e1','Desetinná čísla','🪐','Desetinná čárka odděluje celé části od desetin a setin. Číslo nula celá pět je půl.'],
['e2','Sčítání desetin','➕','Desetinná čísla sčítáme tak, že čárku píšeme pod čárku a sčítáme jako obyčejná čísla.'],
['e3','Zlomky a desetiny','🌗','Jedna polovina je nula celá pět, jedna čtvrtina je nula celá dvacet pět a jedna desetina je nula celá jedna.'],
['e4','Procenta','💯','Procento je setina celku. Padesát procent je polovina a pětadvacet procent je čtvrtina.'],
['e5','Násobky','🔭','Násobek čísla dostaneš, když ho vynásobíš jiným přirozeným číslem. Prvočíslo je dělitelné jen jedničkou a samo sebou.'],
['e6','Velká čísla','🛰️','Velká čísla násobíme a dělíme postupně po řádech a výsledek si zkontrolujeme odhadem.'],
['e7','Objem','📦','Objem kvádru spočítáme jako délka krát šířka krát výška.'],
['e8','Grafy','📊','Sloupcový graf ukazuje počty. Čím je sloupec vyšší, tím je počet větší.'],
['e9','Příběhy','📖','Slovní úloha může mít více kroků. Nejdřív spočítej první část a potom navazuj dál.']]}
];
function vsechnyZvuky(){var o={};function p(t){o['T:'+t]=t;}
var i,j,k;for(i=0;i<100;i++)p(i<20?CISLA19[i]:DESET[Math.floor(i/10)]+(i%10?' '+CISLA19[i%10]:''));
for(i=1;i<10;i++){p(STA[i]);p(TIS[i]);}
FRAZE.forEach(p);CHVALA.forEach(p);
TRIDY.forEach(function(t){t.u.forEach(function(u){p(u[3]);});});
DES.forEach(function(f){p(f+' a');});JED.forEach(function(f){p(f+'?');});
for(var key in UJ){UJ[key].forEach(function(f){p(f+'?');});p('Kolik '+UJ[key][2]+' je');}
VYR.forEach(function(v){v.forEach(function(f){p(f+'.');});JMENA.forEach(function(m){p('Kolik '+v[2]+' má '+m.n+' teď?');p('Kolik '+v[2]+' zbylo '+m.d+'?');});p('Kolik '+v[2]+' je celkem ve');});
JMENA.forEach(function(m){p(m.n+' má');p(m.n+' měl'+(m.z?'a':''));});
return o;}
if(typeof module!='undefined')module.exports={vsechnyZvuky:vsechnyZvuky};

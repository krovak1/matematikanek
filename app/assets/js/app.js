(function(){
var A=document.getElementById('app');
var R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
var pick=function(a){return a[R(0,a.length-1)];};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var OBJ=['🍎','🐟','⭐','🐞','🍓','🎈','🐥','🌸','🚗','🍪'];
var SL=['nula','jedna','dva','tři','čtyři','pět','šest','sedm','osm','devět','deset'];
var save;try{save=JSON.parse(localStorage.getItem('mm'));}catch(e){}
save=save||{s:{},snd:1,say:1};
function uloz(){try{localStorage.setItem('mm',JSON.stringify(save));}catch(e){}}
function hv(id){return save.s[id]||0;}
var ac;
function ton(f,d,t0,ty){if(!save.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(t0||0);o.type=ty||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0.2,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.start(t);o.stop(t+d);}catch(e){}}
function mluv(t,force){if(!(save.say||force)||!window.speechSynthesis)return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);u.lang='cs-CZ';u.rate=0.9;speechSynthesis.speak(u);}catch(e){}}

/* ---------- pomocné prvky ---------- */
function grp(n,e,x){var h=`<div class='skup'>`;for(var i=0;i<n;i+=5){h+=`<div class='rad'>`;for(var j=i;j<Math.min(n,i+5);j++)h+=`<span class='o${j>=n-(x||0)?' x':''}'>${e}</span>`;h+='</div>';}return h+'</div>';}
function numOpts(c,lo,hi,k){var s=[c],g=0;while(s.length<k&&g++<200){var v=c+R(-3,3);if(v>=lo&&v<=hi&&s.indexOf(v)<0)s.push(v);}for(var v2=lo;s.length<k&&v2<=hi;v2++)if(s.indexOf(v2)<0)s.push(v2);return shuffle(s).map(function(v){return{h:''+v,ok:v===c};});}
function poly(n,c){var p=[];for(var i=0;i<n;i++){var a=(-90+(n==4?45:0)+i*360/n)*Math.PI/180;p.push((50+40*Math.cos(a)).toFixed(1)+','+(50+40*Math.sin(a)).toFixed(1));}return `<svg class='tvar' viewBox='0 0 100 100'><polygon points='${p.join(' ')}' fill='${c}' stroke='#fff' stroke-width='3'/></svg>`;}
function kruh(c){return `<svg class='tvar' viewBox='0 0 100 100'><circle cx='50' cy='50' r='40' fill='${c}' stroke='#fff' stroke-width='3'/></svg>`;}
function obd(c){return `<svg class='tvar' viewBox='0 0 100 100'><rect x='8' y='27' width='84' height='46' rx='3' fill='${c}' stroke='#fff' stroke-width='3'/></svg>`;}
function hodiny(h,m){var s=`<svg class='hod' viewBox='0 0 200 200'><circle cx='100' cy='100' r='94' fill='#fff' stroke='#355' stroke-width='6'/>`;for(var i=1;i<=12;i++){var a=i*Math.PI/6;s+=`<text x='${100+76*Math.sin(a)}' y='${100-76*Math.cos(a)+8}' font-size='22' text-anchor='middle' font-weight='700' fill='#234'>${i}</text>`;}
function ruka(a,l,w,c){var r=a*Math.PI/180;return `<line x1='100' y1='100' x2='${100+l*Math.sin(r)}' y2='${100-l*Math.cos(r)}' stroke='${c}' stroke-width='${w}' stroke-linecap='round'/>`;}
return s+ruka((h%12+m/60)*30,42,9,'#e74c3c')+ruka(m*6,60,6,'#2c3e50')+`<circle cx='100' cy='100' r='7' fill='#2c3e50'/></svg>`;}

/* ---------- generátory příkladů ---------- */
var G={
count:function(lo,hi){var n=R(lo,hi),e=pick(OBJ);return{key:'c'+n+e,q:'Kolik jich je?',v:grp(n,e),tap:1,o:numOpts(n,0,Math.max(hi,5),4)};},
cislo:function(max){var n=R(0,max);return{key:'n'+n,q:'Najdi číslo '+SL[n]+'.',v:`<div class='velky'>🔎</div>`,o:numOpts(n,0,max,4)};},
vice:function(max,mene){var a=R(1,max),b=R(1,max);if(a==b)b=a<max?a+1:a-1;var e=pick(OBJ);return{key:'v'+a+'_'+b+mene,q:mene?'Kde je méně?':'Kde je víc?',cls:'skupiny',o:shuffle([{h:grp(a,e),ok:mene?a<b:a>b},{h:grp(b,e),ok:mene?b<a:b>a}])};},
scit:function(max,vis){var a=R(1,max-1),b=R(1,max-a),e=pick(OBJ);return{key:'s'+a+'+'+b,q:a+' + '+b+' = ?',v:vis?grp(a,e)+`<div class='znak'>+</div>`+grp(b,e):'',o:numOpts(a+b,0,max,4)};},
odc:function(max,vis){var a=R(2,max),b=R(1,a),e=pick(OBJ);return{key:'o'+a+'-'+b,q:a+' − '+b+' = ?',v:vis?grp(a,e,b):'',o:numOpts(a-b,0,max,4)};},
por:function(max){var a=R(0,max),b=Math.random()<0.2?a:R(0,max);return{key:'p'+a+'_'+b,q:'Které znaménko patří doprostřed?',v:`<div class='rovnice'><span>${a}</span><span class='otaz'>?</span><span>${b}</span></div>`,cls:'znamenka',o:[{h:'&lt;',ok:a<b},{h:'=',ok:a==b},{h:'&gt;',ok:a>b}]};},
rada:function(d){var st,s;if(d==0){st=1;s=R(0,6);}else if(d==1){st=pick([2,-1]);s=st>0?R(0,6):R(6,10);}else{st=pick([2,5,10]);s=st==2?2*R(0,4):st*R(0,2);}
var arr=[],i;for(i=0;i<5;i++)arr.push(s+i*st);var mi=R(1,3),ans=arr[mi];
var cand=shuffle([ans+Math.abs(st),ans-Math.abs(st),ans+1,ans-1,ans+2,ans+3].filter(function(v,k,a){return v>=0&&v!=ans&&a.indexOf(v)==k;})).slice(0,3);
var o=shuffle([ans].concat(cand)).map(function(v){return{h:''+v,ok:v===ans};});
return{key:'r'+arr.join(',')+mi,q:'Které číslo chybí?',v:`<div class='rada'>`+arr.map(function(v,k){return k==mi?`<span class='otaz'>?</span>`:`<span>${v}</span>`;}).join('')+'</div>',o:o};},
dopl:function(t){var a=R(1,t-1),e=pick(OBJ);return{key:'d'+a+'_'+t,q:a+' + ? = '+t,v:grp(a,e),o:numOpts(t-a,0,t,4)};},
tvar:function(d){var c=pick(['#ff4b4b','#1cb0f6','#58cc02','#ff9600','#ce82ff']);
var all=[{n:'kruh',s:0,f:kruh},{n:'čtverec',s:4,f:function(c){return poly(4,c);}},{n:'obdélník',s:4,f:obd},{n:'trojúhelník',s:3,f:function(c){return poly(3,c);}},{n:'pětiúhelník',s:5,f:function(c){return poly(5,c);}},{n:'šestiúhelník',s:6,f:function(c){return poly(6,c);}}];
var pool=d==0?all.slice(0,4):all,t=pick(pool);
if(d>=1&&t.s>0&&Math.random()<0.5)return{key:'t'+t.n+'s',q:'Kolik má stran?',v:t.f(c),o:numOpts(t.s,3,7,4)};
return{key:'t'+t.n,q:'Jaký je to tvar?',v:t.f(c),cls:'skupiny',o:shuffle([t].concat(shuffle(pool.filter(function(x){return x!==t;})).slice(0,3))).map(function(x){return{h:x.n,ok:x===t};})};},
hod:function(d){var h=R(1,12),m=0;if(d==1)m=pick([0,30]);if(d==2)m=pick([0,15,30,45]);
function f(h,m){return h+':'+(m<10?'0':'')+m;}
var ok=f(h,m),s=[ok];[f(h,m==0?30:0),f(h%12+1,m),f(h==1?12:h-1,m)].forEach(function(x){if(s.indexOf(x)<0)s.push(x);});
while(s.length<4){var x=f(R(1,12),pick([0,30]));if(s.indexOf(x)<0)s.push(x);}
return{key:'h'+ok,q:'Kolik je hodin?',v:hodiny(h,m),say:'Kolik je hodin?',o:shuffle(s).map(function(x){return{h:x,ok:x===ok};})};}
};

/* ---------- okruhy (každý má 3 úrovně) ---------- */
var U=[
{id:'u1',n:'Počítáme',i:'🍎',c:'#58cc02',g:function(d){return G.count(1,[3,5,5][d]);}},
{id:'u2',n:'Do deseti',i:'🔟',c:'#1cb0f6',g:function(d){return d==2&&Math.random()<0.4?G.cislo(10):G.count([3,4,6][d],[7,10,10][d]);}},
{id:'u3',n:'Víc a míň',i:'⚖️',c:'#ff9600',g:function(d){return G.vice([5,8,10][d],Math.random()<0.5);}},
{id:'u4',n:'Sčítání',i:'➕',c:'#ce82ff',g:function(d){return G.scit([5,7,10][d],d<2);}},
{id:'u5',n:'Odčítání',i:'➖',c:'#ff4b4b',g:function(d){return G.odc([5,7,10][d],d<2);}},
{id:'u6',n:'Větší, menší',i:'🔀',c:'#00cd9c',g:function(d){return G.por([5,10,20][d]);}},
{id:'u7',n:'Řady čísel',i:'🪜',c:'#2b70c9',g:function(d){return G.rada(d);}},
{id:'u8',n:'Doplň do 10',i:'🧩',c:'#e84393',g:function(d){return G.dopl(d==0?5:10);}},
{id:'u9',n:'Tvary',i:'🔷',c:'#8a6d3b',g:function(d){return G.tvar(d);}},
{id:'u10',n:'Do dvaceti',i:'🎯',c:'#00b894',g:function(d){return d==0?G.count(11,20):d==1?G.scit(15,false):(Math.random()<0.5?G.scit(20,false):G.odc(20,false));}},
{id:'u11',n:'Hodiny',i:'🕒',c:'#ffb400',g:function(d){return G.hod(d);}}
];

/* ---------- obrazovky ---------- */
var L=null,GB=null;
var CHVALA=['Správně!','Skvěle!','Výborně!','Šikulka!','Bezva!'];
function domu(){L=null;var tot=0;U.forEach(function(u){tot+=hv(u.id);});
var h=`<div class='hlava'><div class='logo'>🐻 Matematikánek</div><div class='body'>⭐ ${tot}</div><button class='ozub' data-a='rodic'>⚙️</button></div><div class='mapa'>`;
U.forEach(function(u,i){var o=i==0||hv(U[i-1].id)>=1,s=hv(u.id),off=Math.round(Math.sin(i*1.1)*70);
h+=`<div class='uzel' style='transform:translateX(${off}px)'><button class='kruh${o?'':' zam'}${s>=3?' zlato':''}' style='background:${o?u.c:'#cfd8dc'}' data-a='${o?'start':'zamek'}' data-k='${i}'>${o?u.i:'🔒'}</button><div class='nazev'>${u.n}</div><div class='hv'>${[0,1,2].map(function(k){return k<s?'⭐':'☆';}).join('')}</div></div>`;});
A.innerHTML=h+'</div>';A.scrollTop=0;}
function start(i){var u=U[i],d=Math.min(2,hv(u.id)),q=[],seen={},g=0;
while(q.length<10&&g++<300){var t=u.g(d);if(!seen[t.key]){seen[t.key]=1;q.push(t);}}
L={i:i,d:d,q:q,hot:0,n:q.length,mist:0,zam:false,t:null,p:0};lekce();}
function rec(force){var t=L.t;var s=t.say||t.q.split('−').join(' minus ').split('+').join(' plus ').split('=').join(' se rovná ').split('?').join('');mluv(s,force);}
function lekce(){var t=L.q[0];L.t=t;L.zam=false;L.p=0;
A.innerHTML=`<div class='lh'><button class='x' data-a='konec'>✕</button><div class='pruh'><div style='width:${L.hot/L.n*100}%'></div></div></div><div class='telo'><div class='otazka'>${t.q} <button class='rep' data-a='rec'>🔊</button></div><div class='vizual'>${t.v||''}</div><div class='mozn ${t.cls||''}'>${t.o.map(function(o,k){return `<button class='mz' data-a='vyber' data-k='${k}'>${o.h}</button>`;}).join('')}</div></div><div class='pata' id='pata'></div>`;
rec(false);}
function vyber(k){if(L.zam)return;L.zam=true;var t=L.t,ok=t.o[k].ok,b=A.querySelectorAll('.mz');
b[k].className+=ok?' dobre':' spatne';
if(!ok){t.o.forEach(function(o,j){if(o.ok)b[j].className+=' dobre';});}
var p=document.getElementById('pata');p.className='pata '+(ok?'ok':'bad');
L.q.shift();
if(ok){L.hot++;ton(660,0.12);ton(880,0.2,0.12);var c=pick(CHVALA);p.innerHTML=`<span>${c}</span><button class='dal' data-a='dal'>Pokračuj</button>`;mluv(c,false);}
else{L.mist++;L.q.push(t);ton(220,0.3,0,'triangle');p.innerHTML=`<span>Zkusíme to ještě</span><button class='dal' data-a='dal'>Pokračuj</button>`;}
}
function dal(){if(L.q.length==0)vysl();else lekce();}
function vysl(){var u=U[L.i],pass=L.mist<=2,nova=false;
if(pass&&hv(u.id)<L.d+1){save.s[u.id]=L.d+1;uloz();nova=true;}
var st=L.mist==0?3:L.mist==1?2:pass?1:0;
A.innerHTML=`<div class='stred'><div class='velky pop'>${pass?'🎉':'💪'}</div><div>${pass?'Hotovo! Jsi šikulka!':'Skoro! Zkus to ještě jednou.'}</div><div class='velky'>${'⭐'.repeat(st)||'☆'}</div>${nova?`<div>Nová úroveň: ${L.d+1} z 3</div>`:''}<button class='dal' data-a='domu'>Pokračuj</button></div>`;
ton(523,0.15);ton(659,0.15,0.15);ton(784,0.3,0.3);mluv(pass?'Hotovo!':'Skoro!',false);}
function ov(h){var e=document.getElementById('ov');if(e)e.remove();A.insertAdjacentHTML('beforeend',`<div class='ov' id='ov'><div class='okno'>${h}</div></div>`);}
function zavriOv(){var e=document.getElementById('ov');if(e){e.remove();return true;}return false;}
function rodic(){var a=R(3,9),b=R(6,9),o=numOpts(a*b,10,90,4);GB=o;
A.innerHTML=`<div class='stred'><div>Pro rodiče: kolik je ${a} × ${b}?</div><div class='mozn'>${o.map(function(x,k){return `<button class='mz' data-a='brana' data-k='${k}'>${x.h}</button>`;}).join('')}</div><button class='tl' data-a='domu'>Zpět</button></div>`;}
function nastaveni(){A.innerHTML=`<div class='stred'><div>Nastavení</div><button class='tl' data-a='snd'>Zvuky: ${save.snd?'zapnuto':'vypnuto'}</button><button class='tl' data-a='say'>Čtení nahlas: ${save.say?'zapnuto':'vypnuto'}</button><button class='tl' data-a='reset'>Smazat postup</button><div style='font-size:18px'>Aplikace nemá reklamy, nákupy ani přístup k internetu.</div><button class='tl' data-a='domu'>Hotovo</button></div>`;}

A.addEventListener('click',function(e){
var o=e.target.closest('.o');
if(o&&L&&L.t&&L.t.tap&&!L.zam&&!o.getAttribute('data-n')){L.p++;o.setAttribute('data-n',L.p);o.insertAdjacentHTML('beforeend','<b>'+L.p+'</b>');ton(500+L.p*30,0.1);mluv(''+L.p,false);return;}
var b=e.target.closest('[data-a]');if(!b)return;
var a=b.getAttribute('data-a'),k=+b.getAttribute('data-k');
if(a=='start')start(k);
else if(a=='zamek'){ton(200,0.2,0,'triangle');}
else if(a=='vyber')vyber(k);
else if(a=='dal')dal();
else if(a=='rec')rec(true);
else if(a=='domu'){zavriOv();domu();}
else if(a=='konec')ov(`Opravdu skončit?<button class='tl' data-a='zustan'>Zůstat</button><button class='tl' data-a='domu'>Skončit</button>`);
else if(a=='zustan')zavriOv();
else if(a=='rodic')rodic();
else if(a=='brana'){if(GB[k].ok)nastaveni();else domu();}
else if(a=='snd'){save.snd=save.snd?0:1;uloz();nastaveni();}
else if(a=='say'){save.say=save.say?0:1;uloz();nastaveni();}
else if(a=='reset'){if(b.getAttribute('data-j')){save.s={};uloz();domu();}else{b.setAttribute('data-j','1');b.textContent='Opravdu? Klepni znovu';}}
});
window.zpet=function(){if(zavriOv())return true;if(L){ov(`Opravdu skončit?<button class='tl' data-a='zustan'>Zůstat</button><button class='tl' data-a='domu'>Skončit</button>`);return true;}
if(A.querySelector('.mapa'))return false;domu();return true;};
domu();
})();

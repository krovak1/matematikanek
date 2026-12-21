(function(){
var A=document.getElementById('app');
var R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
var pick=function(a){return a[R(0,a.length-1)];};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var OBJ=['🍎','🐟','⭐','🐞','🍓','🎈','🐥','🌸','🚗','🍪'];
var save;try{save=JSON.parse(localStorage.getItem('mm2'));}catch(e){}
save=save||{};save.s=save.s||{};save.v=save.v||{};if(save.snd==null)save.snd=1;if(save.say==null)save.say=1;
function uloz(){try{localStorage.setItem('mm2',JSON.stringify(save));}catch(e){}}
function hv(id){return save.s[id]||0;}
var VSE=[];TRIDY.forEach(function(t){t.u.forEach(function(u,i){VSE.push({id:u[0],n:u[1],i:u[2],uc:u[3],tr:t.n,poz:i,c:['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b','#00cd9c','#2b70c9','#e84393','#8a6d3b','#00b894','#ffb400','#6c5ce7'][i%12]});});});
/* ---------- zvuk a dabing ---------- */
var ac;
function ton(f,d,t0,ty){if(!save.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(t0||0);o.type=ty||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0.2,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.start(t);o.stop(t+d);}catch(e){}}
var AU=null,TOK=0;
function hraj(list,force){if(!(save.say||force))return;var my=++TOK;try{window.speechSynthesis.cancel();}catch(e){}if(AU){try{AU.pause();}catch(e){}AU=null;}
var f=list.map(function(t){return typeof ZVUKY!='undefined'?ZVUKY['T:'+t]:null;});
if(f.length&&f.every(Boolean)){var i=0;(function dalsi(){if(my!=TOK||i>=f.length)return;AU=new Audio('zvuk/'+f[i++]+'.mp3');AU.onended=dalsi;AU.play().catch(function(){});})();}
else{try{var u=new SpeechSynthesisUtterance(list.join(' '));u.lang='cs-CZ';u.rate=0.9;window.speechSynthesis.speak(u);}catch(e){}}}
function ex(tokens){var r=[];tokens.forEach(function(t){
if(typeof t=='number'){if(t<0){r.push('minus');t=-t;}var c=casti(t);if(c)r=r.concat(c);else r.push(String(t));}
else if(typeof t=='object'){var p=t.d.split(',');r=r.concat(ex([+p[0]]));r.push('celá');var f=p[1];for(var i=0;i<f.length&&f[i]=='0';i++)r.push('nula');r=r.concat(ex([+f]));}
else r.push(t);});return r;}
/* ---------- konfety ---------- */
var KC=document.getElementById('konf'),kx=KC.getContext('2d'),part=[],krun=false;
function konfety(n){KC.width=innerWidth;KC.height=innerHeight;var col=['#ff4b4b','#ffc800','#58cc02','#1cb0f6','#ce82ff','#ff9600'];for(var i=0;i<n;i++)part.push({x:innerWidth/2,y:innerHeight*0.6,vx:(Math.random()-0.5)*18,vy:-8-Math.random()*13,s:6+Math.random()*9,c:col[i%6],r:Math.random()*6,vr:(Math.random()-0.5)*0.4,l:90+Math.random()*40});if(!krun){krun=true;kr();}}
function kr(){kx.clearRect(0,0,KC.width,KC.height);part=part.filter(function(p){return p.l>0;});part.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.45;p.r+=p.vr;p.l--;kx.save();kx.translate(p.x,p.y);kx.rotate(p.r);kx.fillStyle=p.c;kx.fillRect(-p.s/2,-p.s/3,p.s,p.s*0.6);kx.restore();});if(part.length)requestAnimationFrame(kr);else krun=false;}
/* ---------- maskot ---------- */
function medved(st,cls){var usta=st=='s'?`<path d='M43 76 Q50 70 57 76' stroke='#5b3a1e' stroke-width='3' fill='none' stroke-linecap='round'/>`:st=='j'?`<path d='M40 69 Q50 87 60 69 Z' fill='#7a2b2b' stroke='#5b3a1e' stroke-width='2.5' stroke-linejoin='round'/><ellipse cx='50' cy='77' rx='5' ry='3' fill='#ff7a8a'/>`:`<path d='M42 70 Q50 79 58 70' stroke='#5b3a1e' stroke-width='3' fill='none' stroke-linecap='round'/>`;
var oci=st=='j'?`<path d='M32 53 Q38 45 44 53' stroke='#2b1a0c' stroke-width='3.5' fill='none' stroke-linecap='round'/><path d='M56 53 Q62 45 68 53' stroke='#2b1a0c' stroke-width='3.5' fill='none' stroke-linecap='round'/>`:`<circle cx='38' cy='52' r='5' fill='#2b1a0c'/><circle cx='62' cy='52' r='5' fill='#2b1a0c'/><circle cx='39.8' cy='50.2' r='1.8' fill='#fff'/><circle cx='63.8' cy='50.2' r='1.8' fill='#fff'/>`+(st=='s'?`<path d='M31 42 L44 46 M69 42 L56 46' stroke='#5b3a1e' stroke-width='3' stroke-linecap='round'/>`:'');
return `<svg class='med ${cls||''}' viewBox='0 0 100 100'><circle cx='24' cy='26' r='14' fill='#b9783f'/><circle cx='24' cy='26' r='7' fill='#f3c9a0'/><circle cx='76' cy='26' r='14' fill='#b9783f'/><circle cx='76' cy='26' r='7' fill='#f3c9a0'/><circle cx='50' cy='54' r='38' fill='#c98a4b'/><ellipse cx='50' cy='66' rx='20' ry='16' fill='#f3d3ae'/>${oci}<ellipse cx='50' cy='62' rx='6' ry='4.5' fill='#3a2211'/>${usta}<circle cx='26' cy='64' r='6' fill='#ff9aa8' opacity='.6'/><circle cx='74' cy='64' r='6' fill='#ff9aa8' opacity='.6'/></svg>`;}
/* ---------- pomocné ---------- */
function fm(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'&nbsp;').replace('-','−');}
function grp(n,e,x){var h=`<div class='skup'>`;for(var i=0;i<n;i+=5){h+=`<div class='rad'>`;for(var j=i;j<Math.min(n,i+5);j++)h+=`<span class='o${j>=n-(x||0)?' x':''}' style='animation-delay:${j*0.05}s'>${e}</span>`;h+='</div>';}return h+'</div>';}
function mrizka(a,b,e){var h=`<div class='skup mn'>`;for(var i=0;i<a;i++){h+=`<div class='rad'>`;for(var j=0;j<b;j++)h+=`<span class='o' style='animation-delay:${(i*b+j)*0.03}s'>${e}</span>`;h+='</div>';}return h+'</div>';}
function numOpts(c,lo,hi,k){var s=[c],g=0;while(s.length<k&&g++<200){var v=c+R(-3,3);if(v>=lo&&v<=hi&&s.indexOf(v)<0)s.push(v);}for(var v2=lo;s.length<k&&v2<=hi;v2++)if(s.indexOf(v2)<0)s.push(v2);return shuffle(s).map(function(v){return{h:''+v,ok:v===c};});}
function nOpts(c,neg,suf){suf=suf||'';var d=[1,-1,2,-2];if(Math.abs(c)>=10)d.push(5,-5,10,-10);if(Math.abs(c)>=150)d.push(100,-100,50,-50);if(Math.abs(c)>=1500)d.push(1000,-1000);var s=[c];shuffle(d).forEach(function(x){var v=c+x;if(s.length<4&&(neg||v>=0)&&s.indexOf(v)<0)s.push(v);});var k=1;while(s.length<4){if(s.indexOf(c+k)<0)s.push(c+k);k++;}return shuffle(s).map(function(v){return{h:fm(v)+suf,ok:v===c};});}
function eq(a,op,b){return{q:fm(a)+' '+op+' '+fm(b)+' = ?',s:['Kolik je',a,OPW[op],b]};}
function mk(t){if(!t.q)t.q=t.s.map(function(x){return typeof x=='number'?fm(x):typeof x=='object'?x.d:x;}).join(' ');return t;}
function frac(k,n){return `<span class='zl'><b>${k}</b><i>${n}</i></span>`;}
function dec(v,p){return (v/Math.pow(10,p)).toFixed(p).replace('.',',');}
function poly(n,c){var p=[];for(var i=0;i<n;i++){var a=(-90+(n==4?45:0)+i*360/n)*Math.PI/180;p.push((50+40*Math.cos(a)).toFixed(1)+','+(50+40*Math.sin(a)).toFixed(1));}return `<svg class='tvar' viewBox='0 0 100 100'><polygon points='${p.join(' ')}' fill='${c}' stroke='#fff' stroke-width='3' stroke-linejoin='round'/></svg>`;}
function kruh(c){return `<svg class='tvar' viewBox='0 0 100 100'><circle cx='50' cy='50' r='40' fill='${c}' stroke='#fff' stroke-width='3'/></svg>`;}
function obd(c){return `<svg class='tvar' viewBox='0 0 100 100'><rect x='8' y='27' width='84' height='46' rx='3' fill='${c}' stroke='#fff' stroke-width='3'/></svg>`;}
function hodiny(h,m){var s=`<svg class='hod' viewBox='0 0 200 200'><circle cx='100' cy='100' r='94' fill='#fff' stroke='#ff9600' stroke-width='8'/>`;for(var i=1;i<=12;i++){var a=i*Math.PI/6;s+=`<text x='${100+76*Math.sin(a)}' y='${100-76*Math.cos(a)+8}' font-size='22' text-anchor='middle' font-weight='900' fill='#234'>${i}</text>`;}
function ruka(a,l,w,c){var r=a*Math.PI/180;return `<line x1='100' y1='100' x2='${100+l*Math.sin(r)}' y2='${100-l*Math.cos(r)}' stroke='${c}' stroke-width='${w}' stroke-linecap='round'/>`;}
return s+ruka((h%12+m/60)*30,42,9,'#e74c3c')+ruka(m*6,60,6,'#2c3e50')+`<circle cx='100' cy='100' r='7' fill='#2c3e50'/></svg>`;}
function pie(n,k){var s=`<svg class='kol' viewBox='0 0 100 100'>`;for(var i=0;i<n;i++){var a1=(-90+i*360/n)*Math.PI/180,a2=(-90+(i+1)*360/n)*Math.PI/180;s+=`<path d='M50,50 L${50+44*Math.cos(a1)},${50+44*Math.sin(a1)} A44,44 0 0,1 ${50+44*Math.cos(a2)},${50+44*Math.sin(a2)} Z' fill='${i<k?'#ff9600':'#fff3d6'}' stroke='#fff' stroke-width='2'/>`;}return s+'</svg>';}
function obdSvg(a,b){var w=40+a*14,h=30+b*10;return `<svg class='obd' viewBox='0 0 260 170'><rect x='20' y='15' width='${w}' height='${h}' fill='#ffd27a' stroke='#ff9600' stroke-width='4'/><text x='${20+w/2}' y='${h+38}' text-anchor='middle' font-size='20' font-weight='900'>${a} cm</text><text x='${w+30}' y='${15+h/2+7}' font-size='20' font-weight='900'>${b} cm</text></svg>`;}
function roman(n){var m=[[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']],r='';m.forEach(function(p){while(n>=p[0]){r+=p[1];n-=p[0];}});return r;}
/* ---------- generátory ---------- */
var G={
count:function(lo,hi){var n=R(lo,hi),e=pick(OBJ);return{key:'c'+n+e,s:['Kolik jich je?'],v:grp(n,e),tap:1,o:numOpts(n,0,Math.max(hi,5),4)};},
cislo:function(max){var n=R(0,max);return{key:'n'+n,s:['Najdi číslo',n],v:`<div class='velke'>🔎</div>`,o:numOpts(n,0,max,4)};},
vice:function(max,mene){var a=R(1,max),b=R(1,max);if(a==b)b=a<max?a+1:a-1;var e=pick(OBJ);return{key:'v'+a+'_'+b+mene,s:[mene?'Kde je méně?':'Kde je víc?'],cls:'skupiny',o:shuffle([{h:grp(a,e),ok:mene?a<b:a>b},{h:grp(b,e),ok:mene?b<a:b>a}])};},
scit:function(max,vis){var a=R(1,max-1),b=R(1,max-a),e=pick(OBJ),t=eq(a,'+',b);t.key='s'+a+'+'+b;t.v=vis?grp(a,e)+`<div class='znak'>+</div>`+grp(b,e):'';t.o=numOpts(a+b,0,max,4);return t;},
odc:function(max,vis){var a=R(2,max),b=R(1,a),e=pick(OBJ),t=eq(a,'−',b);t.key='o'+a+'-'+b;t.v=vis?grp(a,e,b):'';t.o=numOpts(a-b,0,max,4);return t;},
por:function(max){var a=R(0,max),b=Math.random()<0.2?a:R(0,max);return{key:'p'+a+'_'+b,s:[a,'a',b,'Které znaménko patří doprostřed?'],q:'Které znaménko patří doprostřed?',v:`<div class='rovnice'><span>${a}</span><span class='otaz'>?</span><span>${b}</span></div>`,cls:'znamenka',o:[{h:'&lt;',ok:a<b},{h:'=',ok:a==b},{h:'&gt;',ok:a>b}]};},
rada:function(d){var st,s;if(d==0){st=1;s=R(0,6);}else if(d==1){st=pick([2,-1]);s=st>0?R(0,6):R(6,10);}else{st=pick([2,5,10]);s=st==2?2*R(0,4):st*R(0,2);}
var arr=[],i;for(i=0;i<5;i++)arr.push(s+i*st);var mi=R(1,3),ans=arr[mi];
var cand=shuffle([ans+Math.abs(st),ans-Math.abs(st),ans+1,ans-1,ans+2,ans+3].filter(function(v,k,a){return v>=0&&v!=ans&&a.indexOf(v)==k;})).slice(0,3);
return{key:'r'+arr.join(',')+mi,s:arr.map(function(v,k){return k==mi?'kolik':v;}).concat(['Které číslo chybí?']),q:'Které číslo chybí?',v:`<div class='rada'>`+arr.map(function(v,k){return k==mi?`<span class='otaz'>?</span>`:`<span>${v}</span>`;}).join('')+'</div>',o:shuffle([ans].concat(cand)).map(function(v){return{h:''+v,ok:v===ans};})};},
dopl:function(t){var a=R(1,t-1),e=pick(OBJ);return{key:'d'+a+'_'+t,s:[a,'plus','kolik','se rovná',t],q:a+' + ? = '+t,v:grp(a,e),o:numOpts(t-a,0,t,4)};},
tvar:function(d){var c=pick(['#ff4b4b','#1cb0f6','#58cc02','#ff9600','#ce82ff']);
var all=[{n:'kruh',s:0,f:kruh},{n:'čtverec',s:4,f:function(c){return poly(4,c);}},{n:'obdélník',s:4,f:obd},{n:'trojúhelník',s:3,f:function(c){return poly(3,c);}},{n:'pětiúhelník',s:5,f:function(c){return poly(5,c);}},{n:'šestiúhelník',s:6,f:function(c){return poly(6,c);}}];
var pool=d==0?all.slice(0,4):all,t=pick(pool);
if(d>=1&&t.s>0&&Math.random()<0.5)return{key:'t'+t.n+'s',s:['Kolik má stran?'],v:t.f(c),o:numOpts(t.s,3,7,4)};
return{key:'t'+t.n,s:['Jaký je to tvar?'],v:t.f(c),cls:'skupiny',o:shuffle([t].concat(shuffle(pool.filter(function(x){return x!==t;})).slice(0,3))).map(function(x){return{h:x.n,ok:x===t};})};},
hod:function(d,mm){var h=R(1,12),m=0;if(mm)m=pick([0,15,30,45]);else if(d==1)m=pick([0,30]);else if(d==2)m=pick([0,15,30,45]);
function f(h,m){return h+':'+(m<10?'0':'')+m;}
var ok=f(h,m),s=[ok];[f(h,m==0?30:0),f(h%12+1,m),f(h==1?12:h-1,m)].forEach(function(x){if(s.indexOf(x)<0)s.push(x);});
while(s.length<4){var x=f(R(1,12),pick([0,30]));if(s.indexOf(x)<0)s.push(x);}
return{key:'h'+ok,s:['Kolik je hodin?'],v:hodiny(h,m),o:shuffle(s).map(function(x){return{h:x,ok:x===ok};})};},
arit:function(op,r1,r2,vis){var a,b,ans;
if(op=='+'){a=R(r1[0],r1[1]);b=R(r2[0],r2[1]);ans=a+b;}
else if(op=='−'){a=R(r1[0],r1[1]);b=R(r2[0],Math.min(r2[1],a));ans=a-b;}
else if(op=='×'){a=R(r1[0],r1[1]);b=R(r2[0],r2[1]);ans=a*b;}
else{b=R(r2[0],r2[1]);ans=R(r1[0],r1[1]);a=b*ans;}
var t=eq(a,op,b);t.key=a+op+b;t.o=nOpts(ans);if(vis&&op=='×'&&a<=6&&b<=10)t.v=mrizka(a,b,pick(OBJ));return t;},
nasob:function(tab,vis,del){var a=pick(tab),b=R(1,10);if(del){var t=eq(a*b,':',a);t.key=a*b+':'+a;t.o=nOpts(b);return t;}if(Math.random()<0.5){var x=a;a=b;b=x;}var t2=eq(a,'×',b);t2.key=a+'x'+b;t2.o=nOpts(a*b);if(vis&&a<=6&&b<=10)t2.v=mrizka(a,b,pick(OBJ));return t2;},
zbyt:function(){var b=R(4,9),k=R(2,9),r=R(1,b-1),a=b*k+r;return{key:'z'+a+':'+b,s:['Jaký je zbytek po dělení',a,'děleno',b],q:'Zbytek: '+a+' : '+b+' = ?',o:numOpts(r,0,b-1,4)};},
mist:function(mode,digs){if(mode==0){var t=R(1,9),j=R(0,9);return{key:'m'+t+j,s:['Které číslo má',t,DES[t==1?0:t<5?1:2]+' a',j,SK(j,JED)+'?'],q:'Které číslo má '+t+' '+SK(t,DES)+' a '+j+' '+SK(j,JED)+'?',o:numOpts(t*10+j,10,99,4)};}
var N=R(Math.pow(10,digs-1),Math.pow(10,digs)-1),str=String(N),p=R(0,digs-1),dg=+str[p];if(dg==0)return G.mist(mode,digs);var val=dg*Math.pow(10,digs-1-p),vs=[val];for(var k=0;k<=digs&&vs.length<4;k++){var v=dg*Math.pow(10,k);if(vs.indexOf(v)<0)vs.push(v);}
return{key:'m'+N+dg+p,s:['Jaká je hodnota číslice',dg,'v čísle',N],q:'Jaká je hodnota číslice '+dg+' v čísle '+fm(N)+'?',o:shuffle(vs).map(function(v){return{h:fm(v),ok:v===val};})};},
sudl:function(max){var sud=Math.random()<0.5,c=R(1,max),o=[],i;if((c%2==0)!=sud)c++;o=[c];while(o.length<4){var v=R(1,max);if((v%2==0)!=sud&&o.indexOf(v)<0)o.push(v);}return{key:'sl'+c+sud,s:[sud?'Které číslo je sudé?':'Které číslo je liché?'],o:shuffle(o).map(function(v){return{h:''+v,ok:v===c};})};},
penize:function(d){var C=[1,2,5,10,20,50],B=[100,200,500],n=R(2,d==0?3:d==1?4:5),items=[],sum=0,i;for(i=0;i<n;i++){var v=d==2&&Math.random()<0.4?pick(B):pick(d==0?[1,2,5,10]:C);items.push(v);sum+=v;}
return{key:'pe'+items.join(','),s:['Kolik korun je to dohromady?'],v:`<div class='penize'>`+items.map(function(v){return v>=100?`<span class='bankovka'>${v}&nbsp;Kč</span>`:`<span class='mince'>${v}</span>`;}).join('')+'</div>',o:nOpts(sum,false,' Kč')};},
jedn:function(gr){var P=[['m','cm',100,[1,5]]];if(gr>=3)P.push(['km','m',1000,[1,9]],['kg','g',1000,[1,5]],['h','min',60,[1,5]],['cm','mm',10,[1,9]]);if(gr>=4)P.push(['min','s',60,[1,5]],['l','dl',10,[1,9]],['m','dm',10,[1,9]]);
var p=pick(P),n=R(p[3][0],p[3][1]);return{key:'j'+p[0]+n,s:['Kolik '+UJ[p[1]][2]+' je',n,SK(n,UJ[p[0]])+'?'],q:'Kolik '+p[1]+' je '+n+' '+p[0]+'?',o:nOpts(n*p[2])};},
obv:function(d,obsah){var kv=Math.random()<0.4,a=R(2,d==0?6:10),b=kv?a:R(2,d==0?6:10);if(!kv&&a==b)b++;var ans=obsah?a*b:2*(a+b);
return{key:'ob'+a+'_'+b+obsah,s:[(obsah?'Jaký je obsah ':'Jaký je obvod ')+(kv?'čtverce?':'obdélníku?')],v:obdSvg(a,b),o:nOpts(ans,false,obsah?' cm&sup2;':' cm')};},
zlom:function(d){var N=[2,3,4,5,6,8,10],n=pick(d==0?[2,3,4]:N),k=R(1,n-1),vs=[[k,n]],g=0;while(vs.length<4&&g++<100){var kk=R(1,n-1),nn=pick(N);if(nn<=kk)continue;if(kk*n==k*nn)continue;if(vs.some(function(x){return x[0]==kk&&x[1]==nn;}))continue;vs.push([kk,nn]);}
return{key:'zl'+k+'_'+n,s:['Jaká část je vybarvená?'],v:pie(n,k),o:shuffle(vs).map(function(x){return{h:frac(x[0],x[1]),ok:x[0]==k&&x[1]==n};})};},
zlz:function(mx){var k=R(2,mx),m=R(2,10),n=k*m;return{key:'zz'+n+'_'+k,s:['Rozděl',n,'na',k,'stejné díly. Kolik je v jednom dílu?'],q:'Rozděl '+fm(n)+' na '+k+' stejné díly. Kolik je v jednom dílu?',o:nOpts(m)};},
zaokr:function(lvl){var n=R(lvl==1?11:lvl==2?101:1001,lvl==1?999:lvl==2?9999:9999),u=lvl==1?10:lvl==2?100:1000,ans=Math.round(n/u)*u;return{key:'za'+n+lvl,s:['Zaokrouhli',n,lvl==1?'na desítky.':lvl==2?'na stovky.':'na tisíce.'],q:'Zaokrouhli '+fm(n)+' '+(lvl==1?'na desítky.':lvl==2?'na stovky.':'na tisíce.'),o:nOpts(ans)};},
zap:function(){var a=R(-9,9),b=R(1,9),plus=Math.random()<0.5,ans=plus?a+b:a-b,t=eq(a,plus?'+':'−',b);t.key='zp'+a+plus+b;t.v=`<div class='velke'>🌡️</div>`;t.o=nOpts(ans,true);return t;},
rim:function(mx){var n=R(1,mx);return{key:'ri'+n,s:['Které číslo je zapsané římskými číslicemi?'],v:`<div class='rim'>${roman(n)}</div>`,o:numOpts(n,Math.max(1,n-4),n+4,4)};},
desc:function(mode){if(mode==0){var a=R(1,99),b=R(1,99);if(a==b)b++;var x=dec(a,pick([1,2])),y=dec(b,pick([1,2]));var fa=parseFloat(x.replace(',','.')),fb=parseFloat(y.replace(',','.'));if(fa==fb)return G.desc(0);return{key:'dc'+x+y,s:[{d:x},'a',{d:y},'Které číslo je větší?'],q:'Které číslo je větší?',v:'',cls:'skupiny',o:shuffle([{h:x,ok:fa>fb},{h:y,ok:fb>fa}])};}
var a2=R(11,99),b2=R(11,99),x2=dec(a2,1),y2=dec(b2,1),sum=a2+b2;
return{key:'ds'+a2+'_'+b2,s:['Kolik je',{d:x2},'plus',{d:y2}],q:x2+' + '+y2+' = ?',o:shuffle([sum,sum+1,sum-1,sum+10]).map(function(v){return{h:dec(v,1),ok:v===sum};})};},
zd:function(){var P=[[1,2,'0,5'],[1,4,'0,25'],[3,4,'0,75'],[1,5,'0,2'],[1,10,'0,1'],[3,10,'0,3']],p=pick(P),o=shuffle(P.filter(function(x){return x!==p;})).slice(0,3).map(function(x){return{h:x[2],ok:false};});o.push({h:p[2],ok:true});return{key:'zd'+p[2],s:['Které desetinné číslo se rovná zlomku na obrázku?'],v:frac(p[0],p[1]),o:shuffle(o)};},
proc:function(){var P=[['Kolik procent je jedna polovina?',50],['Kolik procent je jedna čtvrtina?',25],['Kolik procent je jedna desetina?',10],['Kolik procent je tři čtvrtiny?',75],['Kolik procent je jedna pětina?',20]],p=pick(P);return{key:'pr'+p[1],s:[p[0]],o:shuffle([50,25,10,75,20,100].filter(function(v){return v!=p[1];})).slice(0,3).concat([p[1]]).map(function(v){return{h:v+' %',ok:v===p[1]};}).sort(function(){return Math.random()-0.5;})};},
nasobky:function(){if(Math.random()<0.35){var pr=[2,3,5,7,11,13,17,19,23,29,31],nepr=[9,15,21,25,27,33,35,39,45,49,51],p=pick(pr),o=[p].concat(shuffle(nepr).slice(0,3));return{key:'pm'+p,s:['Které číslo je prvočíslo?'],o:shuffle(o).map(function(v){return{h:''+v,ok:v===p};})};}
var k=R(2,9),c=k*R(2,12),o2=[c],g=0;while(o2.length<4&&g++<200){var v=R(5,110);if(v%k!=0&&o2.indexOf(v)<0)o2.push(v);}return{key:'nk'+k+'_'+c,s:['Které číslo je násobkem čísla v rámečku?'],v:`<div class='rim'>${k}</div>`,o:shuffle(o2).map(function(v){return{h:''+v,ok:v===c};})};},
objem:function(){var a=R(2,6),b=R(2,6),c=R(2,6);return{key:'ov'+a+b+c,s:['Jaký je objem kvádru?'],v:`<div class='rim'>📦 ${a}×${b}×${c} cm</div>`,o:nOpts(a*b*c,false,' cm&sup3;')};},
graf:function(){var em=['🍎','🍌','🍇','🍓'],v=[],i;for(i=0;i<4;i++)v.push(R(1,9));var sv=`<svg class='graf' viewBox='0 0 240 150'>`;for(i=0;i<4;i++)sv+=`<rect x='${20+i*55}' y='${130-v[i]*12}' width='40' height='${v[i]*12}' fill='${['#ff4b4b','#ffc800','#ce82ff','#ff7aa8'][i]}' rx='4'/><text x='${40+i*55}' y='146' text-anchor='middle' font-size='16'>${em[i]}</text>`;sv+='</svg>';
if(Math.random()<0.5){var mx=Math.max.apply(null,v);if(v.filter(function(x){return x==mx;}).length>1)return G.graf();var bi=v.indexOf(mx);return{key:'g'+v.join('')+'m',s:['Který sloupec je nejvyšší?'],v:sv,o:em.map(function(e,k){return{h:e,ok:k==bi};})};}
var sum=v[0]+v[1]+v[2]+v[3];return{key:'g'+v.join('')+'s',s:['Kolik je všeho dohromady?'],v:sv,o:nOpts(sum)};},
slovni:function(gr,d,kind){var M={1:[10,15,20],2:[30,60,100],3:[100,300,1000],4:[500,2000,9000],5:[1000,5000,9999]}[gr][d],N=pick(JMENA),V=pick(VYR),z=N.z?'a':'',ks=kind||pick(gr==1?['add','sub']:gr==2?['add','sub','mul']:gr==3?['add','sub','mul','div']:gr==4?['add','sub','mul','div','two']:['mul','div','two','two']);
function Fo(n){return SK(n,V)+'.';}
if(ks=='add'){var a=R(Math.floor(M/4)+1,Math.floor(M*0.6)),b=R(1,Math.floor(M*0.4));return{key:'sa'+N.n+a+b+V[0],s:[N.n+' má',a,Fo(a),(N.z?'Dostala':'Dostal')+' ještě',b,Fo(b),'Kolik '+V[2]+' má '+N.n+' teď?'],o:nOpts(a+b)};}
if(ks=='sub'){var a1=R(Math.floor(M/3)+2,M),b1=R(1,a1-1);return{key:'ss'+N.n+a1+b1+V[0],s:[N.n+' měl'+z,a1,Fo(a1),(N.z?'Dala':'Dal')+' kamarádovi',b1,Fo(b1),'Kolik '+V[2]+' zbylo '+N.d+'?'],o:nOpts(a1-b1)};}
if(ks=='mul'){var a2=R(2,gr<3?5:gr==3?9:20),b2=R(2,gr<3?5:9);return{key:'sm'+a2+'_'+b2+V[0],s:['V každé krabici je',a2,Fo(a2),'Kolik '+V[2]+' je celkem ve',b2,'krabicích?'],o:nOpts(a2*b2)};}
if(ks=='div'){var b3=R(2,5),k=R(2,gr<4?5:10),a3=b3*k;return{key:'sd'+a3+'_'+b3+V[0],s:[N.n+' má',a3,Fo(a3),'Rozdělí je stejně mezi',b3,b3<5?'děti.':'dětí.','Kolik jich dostane každé dítě?'],o:nOpts(k)};}
var a4=R(Math.floor(M/4)+1,Math.floor(M*0.6)),b4=R(1,Math.floor(M*0.4)),c4=R(1,a4+b4-1);return{key:'s2'+N.n+a4+b4+c4+V[0],s:[N.n+' má',a4,Fo(a4),(N.z?'Dostala':'Dostal')+' ještě',b4,Fo(b4),(N.z?'Dala':'Dal')+' kamarádovi',c4,Fo(c4),'Kolik '+V[2]+' zbylo '+N.d+'?'],o:nOpts(a4+b4-c4)};}
};
/* ---------- okruhy -> generátory ---------- */
var GEN={
a1:function(d){return G.count(1,[3,5,5][d]);},
a2:function(d){return d==2&&Math.random()<0.4?G.cislo(10):G.count([3,4,6][d],[7,10,10][d]);},
a3:function(d){return G.vice([5,8,10][d],Math.random()<0.5);},
a4:function(d){return G.scit([5,7,10][d],d<2);},
a5:function(d){return G.odc([5,7,10][d],d<2);},
a6:function(d){return G.por([5,10,20][d]);},
a7:function(d){return G.rada(d);},
a8:function(d){return G.dopl(d==0?5:10);},
a9:function(d){return G.tvar(d);},
a10:function(d){return d==0?G.count(11,20):d==1?G.scit(15,false):(Math.random()<0.5?G.scit(20,false):G.odc(20,false));},
a11:function(d){return G.hod(d);},
a12:function(d){return G.slovni(1,d);},
b1:function(d){return d==0?G.mist(0):d==1?G.por(99):Math.random()<0.5?G.mist(0):G.por(100);},
b2:function(d){return G.arit('+',[[10,30],[10,50],[10,70]][d],[[2,9],[10,30],[10,40]][d]);},
b3:function(d){return G.arit('−',[[20,50],[30,80],[40,99]][d],[[2,9],[10,30],[10,40]][d]);},
b4:function(d){return G.nasob([2,5,10],d==0,false);},
b5:function(d){return G.nasob(d==0?[3,4]:[2,3,4,5,10],d==0,false);},
b6:function(d){return G.sudl([20,50,99][d]);},
b7:function(d){return G.penize(d);},
b8:function(d){return G.jedn(2);},
b9:function(d){return G.hod(1,true);},
b10:function(d){return G.slovni(2,d);},
c1:function(d){return G.mist(1,3);},
c2:function(d){return G.arit('+',[[100,400],[100,600],[100,700]][d],[[10,90],[10,300],[50,299]][d]);},
c3:function(d){return G.arit('−',[[200,500],[300,800],[400,999]][d],[[10,90],[10,300],[50,299]][d]);},
c4:function(d){return G.nasob(d==0?[6,7]:d==1?[6,7,8,9]:[6,7,8,9,10],d==0,false);},
c5:function(d){return G.nasob(d==0?[2,3,4,5]:[2,3,4,5,6,7,8,9,10],false,true);},
c6:function(d){return G.zbyt();},
c7:function(d){return Math.random()<0.5?G.zlom(d):G.zlz(d==0?4:6);},
c8:function(d){return G.obv(d,false);},
c9:function(d){return G.jedn(3);},
c10:function(d){return G.rim([12,20,39][d]);},
c11:function(d){return G.slovni(3,d);},
d1:function(d){return G.mist(1,[4,5,6][d]);},
d2:function(d){return G.zaokr(d+1);},
d3:function(d){return G.arit('×',[[12,99],[100,500],[100,999]][d],[[2,9],[2,9],[2,9]][d]);},
d4:function(d){return G.arit(':',[[10,99],[50,200],[100,500]][d],[[2,9],[2,9],[2,9]][d]);},
d5:function(d){return Math.random()<0.7?G.zlom(d+1>2?2:d+1):G.zlz(10);},
d6:function(d){return G.zap();},
d7:function(d){return G.obv(d,d>0&&Math.random()<0.5);},
d8:function(d){return G.jedn(4);},
d9:function(d){return G.slovni(4,d);},
e1:function(d){return G.desc(0);},
e2:function(d){return G.desc(1);},
e3:function(d){return G.zd();},
e4:function(d){return G.proc();},
e5:function(d){return G.nasobky();},
e6:function(d){return Math.random()<0.5?G.arit('×',[[100,999],[500,2500],[1000,4999]][d],[[2,9],[3,9],[4,9]][d]):G.arit(':',[[100,999],[200,1500],[500,2500]][d],[[2,9],[3,9],[4,9]][d]);},
e7:function(d){return G.objem();},
e8:function(d){return G.graf();},
e9:function(d){return G.slovni(5,d);}
};
/* ---------- obrazovky ---------- */
var L=null,GB=null;
function tema(){document.body.className='t'+(save.tr||1);}
function domu(){L=null;tema();if(!save.tr){return vyberTridy();}
var T=TRIDY[save.tr-1],tot=0;VSE.forEach(function(u){tot+=hv(u.id);});
var jednotky=VSE.filter(function(u){return u.tr==save.tr;}),ted=-1;for(var j=0;j<jednotky.length;j++){if((j==0||hv(jednotky[j-1].id)>=1)&&hv(jednotky[j].id)<3){ted=j;break;}}
var h=`<div class='hlava'>${medved('v','mini')}<div class='logo'>Matematikánek</div><div class='body'>⭐ ${tot}</div><button class='ozub' data-a='rodic'>⚙️</button></div><div class='tabs'>${TRIDY.map(function(t){return `<button class='tab${t.n==save.tr?' on':''}' data-a='tr' data-k='${t.n}'>${t.n}.</button>`;}).join('')}</div><div class='mapa'><div class='sv'>${T.tema} · ${T.t}</div>`;
jednotky.forEach(function(u,i){var o=i==0||hv(jednotky[i-1].id)>=1,s=hv(u.id),off=Math.round(Math.sin(i*1.1)*70),gi=VSE.indexOf(u);
h+=`<div class='uzel' style='transform:translateX(${off}px)'>${i==ted?`<div class='stbub'>START</div>`:''}<button class='kruh${o?'':' zam'}${s>=3?' zlato':''}${i==ted?' ted':''}' style='background:${o?u.c:'#b0bec5'}' data-a='${o?'otevri':'zamek'}' data-k='${gi}'>${o?u.i:'🔒'}</button><div class='nazev'>${u.n}</div><div class='hv'>${[0,1,2].map(function(k){return k<s?'⭐':'☆';}).join('')}</div></div>`;});
A.innerHTML=h+'</div>';A.scrollTop=0;}
function vyberTridy(){tema();A.innerHTML=`<div class='stred'>${medved('v','obr')}<div class='titul'>Do jaké třídy chodíš?</div><div class='mozn'>${[1,2,3,4,5].map(function(n){return `<button class='mz c${n%4}' data-a='tr' data-k='${n}'>${n}. třída</button>`;}).join('')}</div></div>`;hraj(['Do jaké třídy chodíš?']);}
function otevri(i){var u=VSE[i];ov(`<div>${u.i} ${u.n}</div><button class='tl' data-a='uceb' data-k='${i}'>📖 Učebnice</button><button class='dal' data-a='start' data-k='${i}'>▶ Cvičit</button><button class='tl' data-a='zustan'>Zpět</button>`);}
function uceb(i){zavriOv();var u=VSE[i];save.v[u.id]=1;uloz();A.innerHTML=`<div class='stred'>${medved('v','obr')}<div class='titul'>${u.i} ${u.n}</div><div class='bubl ucbub'><span>${u.uc}</span><button class='rep' data-a='slyst' data-k='${i}'>🔊</button></div><button class='dal' data-a='start' data-k='${i}'>▶ Cvičit</button><button class='tl' data-a='domu'>Zpět</button></div>`;hraj([u.uc]);}
function start(i){zavriOv();var u=VSE[i];if(!save.v[u.id]){uceb(i);return;}var d=Math.min(2,hv(u.id)),q=[],seen={},g=0;
while(q.length<10&&g++<300){var t=mk(GEN[u.id](d));if(!seen[t.key]){seen[t.key]=1;q.push(t);}}
while(q.length<10)q.push(mk(GEN[u.id](d)));
L={i:i,d:d,q:q,hot:0,n:q.length,mist:0,zam:false,t:null,p:0};lekce();}
function rec(force){hraj(ex(L.t.s),force);}
function lekce(){var t=L.q[0];L.t=t;L.zam=false;L.p=0;
A.innerHTML=`<div class='lh'><button class='x' data-a='konec'>✕</button><div class='pruh'><div style='width:${Math.max(4,L.hot/L.n*100)}%'></div></div></div><div class='telo'><div class='ot'>${medved('v','vel')}<div class='bubl'><span>${t.q}</span><button class='rep' data-a='rec'>🔊</button></div></div><div class='vizual'>${t.v||''}</div><div class='mozn ${t.cls||''}'>${t.o.map(function(o,k){return `<button class='mz c${k%4}' data-a='vyber' data-k='${k}'>${o.h}</button>`;}).join('')}</div></div><div class='pata' id='pata'></div>`;
rec(false);}
function vyber(k){if(L.zam)return;L.zam=true;var t=L.t,ok=t.o[k].ok,b=A.querySelectorAll('.mz');
b[k].className+=ok?' dobre':' spatne';if(!ok){t.o.forEach(function(o,j){if(o.ok)b[j].className+=' dobre';});}
var p=document.getElementById('pata');p.className='pata '+(ok?'ok':'bad');L.q.shift();
if(ok){L.hot++;ton(660,0.12);ton(880,0.2,0.12);konfety(30);var c=pick(CHVALA);p.innerHTML=`${medved('j','mala')}<span class='txt'>${c}</span><button class='dal' data-a='dal'>Pokračuj</button>`;hraj([c]);}
else{L.mist++;L.q.push(t);ton(220,0.3,0,'triangle');p.innerHTML=`${medved('s','mala')}<span class='txt'>Nevadí, zkusíme to ještě</span><button class='dal' data-a='dal'>Pokračuj</button>`;hraj(['Nevadí, zkusíme to ještě']);}}
function dal(){if(L.q.length==0)vysl();else lekce();}
function vysl(){var u=VSE[L.i],pass=L.mist<=2,nova=false;
if(pass&&hv(u.id)<L.d+1){save.s[u.id]=L.d+1;uloz();nova=true;}
var st=L.mist==0?3:L.mist==1?2:pass?1:0;
A.innerHTML=`<div class='stred'>${medved(pass?'j':'s','obr')}<div class='titul'>${pass?'Hotovo!':'Skoro!'}</div><div class='hvezdy'>${[0,1,2].map(function(k){return `<span class='hz${k<st?' on':''}' style='animation-delay:${0.3+k*0.35}s'>⭐</span>`;}).join('')}</div>${nova?`<div>Nová úroveň: ${L.d+1} z 3</div>`:''}<button class='dal' data-a='domu'>Pokračuj</button></div>`;
ton(523,0.15);ton(659,0.15,0.15);ton(784,0.3,0.3);hraj([pass?'Hotovo!':'Skoro!']);if(pass)konfety(160);}
function ov(h){var e=document.getElementById('ov');if(e)e.remove();A.insertAdjacentHTML('beforeend',`<div class='ov' id='ov'><div class='okno'>${h}</div></div>`);}
function zavriOv(){var e=document.getElementById('ov');if(e){e.remove();return true;}return false;}
function rodic(){var a=R(3,9),b=R(6,9),o=numOpts(a*b,10,90,4);GB=o;
A.innerHTML=`<div class='stred'><div>Pro rodiče: kolik je ${a} × ${b}?</div><div class='mozn'>${o.map(function(x,k){return `<button class='mz c${k%4}' data-a='brana' data-k='${k}'>${x.h}</button>`;}).join('')}</div><button class='tl' data-a='domu'>Zpět</button></div>`;}
function nastaveni(){A.innerHTML=`<div class='stred'><div class='titul'>Nastavení</div><button class='tl' data-a='snd'>Zvuky: ${save.snd?'zapnuto':'vypnuto'}</button><button class='tl' data-a='say'>Čtení nahlas: ${save.say?'zapnuto':'vypnuto'}</button><button class='tl' data-a='reset'>Smazat postup</button><div style='font-size:18px'>Aplikace nemá reklamy, nákupy ani přístup k internetu.</div><button class='tl' data-a='domu'>Hotovo</button></div>`;}
A.addEventListener('click',function(e){
var o=e.target.closest('.o');
if(o&&L&&L.t&&L.t.tap&&!L.zam&&!o.getAttribute('data-n')){L.p++;o.setAttribute('data-n',L.p);o.insertAdjacentHTML('beforeend','<b>'+L.p+'</b>');ton(500+L.p*30,0.1);hraj(ex([L.p]));return;}
var b=e.target.closest('[data-a]');if(!b)return;
var a=b.getAttribute('data-a'),k=+b.getAttribute('data-k');
if(a=='start')start(k);
else if(a=='otevri')otevri(k);
else if(a=='uceb')uceb(k);
else if(a=='slyst')hraj([VSE[k].uc],true);
else if(a=='tr'){save.tr=k;uloz();domu();}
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
else if(a=='reset'){if(b.getAttribute('data-j')){save.s={};save.v={};uloz();domu();}else{b.setAttribute('data-j','1');b.textContent='Opravdu? Klepni znovu';}}
});
window.zpet=function(){if(zavriOv())return true;if(L){ov(`Opravdu skončit?<button class='tl' data-a='zustan'>Zůstat</button><button class='tl' data-a='domu'>Skončit</button>`);return true;}
if(A.querySelector('.mapa'))return false;domu();return true;};
window.__t={GEN:GEN,VSE:VSE,mk:mk,ex:ex};
domu();
})();

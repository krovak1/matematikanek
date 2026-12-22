(function(){
var A=document.getElementById('app');
var R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
var pick=function(a){return a[R(0,a.length-1)];};
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=R(0,i),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var BOOST=0;
var OBJ=['🍎','🐟','⭐','🐞','🍓','🎈','🐥','🌸','🚗','🍪'];
var save;try{save=JSON.parse(localStorage.getItem('mm2'));}catch(e){}
save=save||{};save.s=save.s||{};save.v=save.v||{};if(save.snd==null)save.snd=1;if(save.say==null)save.say=1;
var profiles;try{profiles=JSON.parse(localStorage.getItem('mmProfiles'));}catch(e){}
profiles=profiles||{active:'1',items:{'1':{name:'Dítě 1',data:save}}};save=profiles.items[profiles.active].data;
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
function persistProfiles(){profiles.items[profiles.active].data=save;localStorage.setItem('mmProfiles',JSON.stringify(profiles));}
function uloz(){try{persistProfiles();}catch(e){} try{localStorage.setItem('mm2',JSON.stringify(save));}catch(e){}}
function hv(id){return save.s[id]||0;}
var VSE=[];TRIDY.forEach(function(t){t.u.forEach(function(u,i){VSE.push({id:u[0],n:u[1],i:u[2],uc:u[3],tr:t.n,poz:i,c:['#58cc02','#1cb0f6','#ff9600','#ce82ff','#ff4b4b','#00cd9c','#2b70c9','#e84393','#8a6d3b','#00b894','#ffb400','#6c5ce7'][i%12]});});});
/* ---------- zvuk a dabing ---------- */
var ac;
function ton(f,d,t0,ty){if(!save.snd)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+(t0||0);o.type=ty||'sine';o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0.2,t);g.gain.exponentialRampToValueAtTime(0.001,t+d);o.start(t);o.stop(t+d);}catch(e){}}
var AU=null,TOK=0;
function stopAudio(){TOK++;if(AU){AU.pause();AU=null;}try{speechSynthesis.cancel();}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)stopAudio();});
function hraj(list,force){if(!(save.say||force))return;var my=++TOK;try{window.speechSynthesis.cancel();}catch(e){}if(AU){try{AU.pause();}catch(e){}AU=null;}
var f=list.map(function(t){return typeof ZVUKY!='undefined'?ZVUKY['T:'+t]:null;});
if(f.length&&f.every(Boolean)){var i=0;(function dalsi(){if(my!=TOK||i>=f.length)return;AU=new Audio('zvuk/'+f[i++]+'.mp3');AU.onended=dalsi;var fallback=function(){if(my!==TOK)return;stopAudio();try{var u=new SpeechSynthesisUtterance(list.join(' '));u.lang='cs-CZ';speechSynthesis.speak(u);}catch(e){}};AU.onerror=fallback;AU.play().catch(fallback);})();}
else{try{var u=new SpeechSynthesisUtterance(list.join(' '));u.lang='cs-CZ';u.rate=0.9;window.speechSynthesis.speak(u);}catch(e){}}}
function ex(tokens){var r=[];tokens.forEach(function(t){
if(typeof t=='number'){if(t<0){r.push('minus');t=-t;}var c=casti(t);if(c)r=r.concat(c);else r.push(String(t));}
else if(typeof t=='object'){var p=t.d.split(',');r=r.concat(ex([+p[0]]));if(p[1]===undefined)return;r.push('čárka');p[1].split('').forEach(function(digit){r.push(CISLA19[+digit]);});}
else r.push(t);});return r;}
/* ---------- konfety ---------- */
var KC=document.getElementById('konf'),kx=KC.getContext('2d'),part=[],krun=false;
function konfety(n,ox,oy){KC.width=innerWidth;KC.height=innerHeight;var col=['#ff4b4b','#ffc800','#58cc02','#1cb0f6','#ce82ff','#ff9600'];for(var i=0;i<n;i++)part.push({x:ox||innerWidth/2,y:oy||innerHeight*0.6,vx:(Math.random()-0.5)*18,vy:-8-Math.random()*13,s:6+Math.random()*9,c:col[i%6],r:Math.random()*6,vr:(Math.random()-0.5)*0.4,l:90+Math.random()*40});if(!krun){krun=true;kr();}}
function kr(){kx.clearRect(0,0,KC.width,KC.height);part=part.filter(function(p){return p.l>0;});part.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=0.45;p.r+=p.vr;p.l--;kx.save();kx.translate(p.x,p.y);kx.rotate(p.r);kx.fillStyle=p.c;kx.fillRect(-p.s/2,-p.s/3,p.s,p.s*0.6);kx.restore();});if(part.length)requestAnimationFrame(kr);else krun=false;}
/* ---------- maskot ---------- */
function medved(st,cls){var B="stroke='#7a4a22' stroke-width='3' fill='none' stroke-linecap='round'";
var oko=function(x,dx){return `<g class='oko'><ellipse cx='${x}' cy='52' rx='8.2' ry='9.4' fill='#fff' stroke='#5b3a1e' stroke-width='1.6'/><circle cx='${x+dx}' cy='53.5' r='5.4' fill='#7a4a22'/><circle cx='${x+dx}' cy='53.5' r='2.9' fill='#1a0f06'/><circle cx='${x+dx+2.2}' cy='51' r='2' fill='#fff'/><circle cx='${x+dx-1.8}' cy='56.2' r='1' fill='#fff'/></g>`;};
var oci,usta,oboci;
if(st=='j'){oci=`<path d='M28 54 Q36 44 44 54' stroke='#2b1a0c' stroke-width='3.6' fill='none' stroke-linecap='round'/><path d='M56 54 Q64 44 72 54' stroke='#2b1a0c' stroke-width='3.6' fill='none' stroke-linecap='round'/>`;oboci=`<path d='M28 40 Q36 34 44 39' ${B}/><path d='M56 39 Q64 34 72 40' ${B}/>`;usta=`<path d='M40 69 Q50 87 60 69 Z' fill='#7a2b2b' stroke='#5b3a1e' stroke-width='2.2' stroke-linejoin='round'/><path d='M42.5 69.6 L57.5 69.6 L56.5 73.6 L43.5 73.6 Z' fill='#fff'/><ellipse cx='50' cy='79' rx='5.5' ry='3.2' fill='#ff7a8a'/>`;}
else if(st=='s'){oci=oko(36,-0.5)+oko(64,0.5)+`<path d='M27 47 Q36 44 45 47 L45 44 Q36 40 27 44 Z' fill='#c98a4b'/><path d='M55 47 Q64 44 73 47 L73 44 Q64 40 55 44 Z' fill='#c98a4b'/><path d='M40 63 Q38 68 40 70' stroke='#6ec6ff' stroke-width='2.6' fill='none' stroke-linecap='round'/>`;oboci=`<path d='M28 44 L45 38' ${B}/><path d='M55 38 L72 44' ${B}/>`;usta=`<path d='M43 77 Q50 70 57 77' stroke='#5b3a1e' stroke-width='3' fill='none' stroke-linecap='round'/>`;}
else{oci=oko(36,0.8)+oko(64,0.8);oboci=`<path d='M28 41 Q36 37 44 40' ${B}/><path d='M56 40 Q64 37 72 41' ${B}/>`;usta=`<path d='M42 71 Q50 79 58 71' stroke='#5b3a1e' stroke-width='3' fill='none' stroke-linecap='round'/>`;}
return `<svg class='med ${cls||''}' viewBox='0 0 100 100'><circle cx='22' cy='28' r='13' fill='#b9783f'/><circle cx='22' cy='28' r='6.5' fill='#f3c9a0'/><circle cx='78' cy='28' r='13' fill='#b9783f'/><circle cx='78' cy='28' r='6.5' fill='#f3c9a0'/><circle cx='50' cy='54' r='38' fill='#d09457'/><path d='M43 18 Q47 8 53 16 Q56 9 60 17' stroke='#8a5a2b' stroke-width='4' fill='none' stroke-linecap='round'/><ellipse cx='50' cy='68' rx='16' ry='12' fill='#f7dcbc'/>${oci}${oboci}<ellipse cx='50' cy='63.5' rx='4.6' ry='3.3' fill='#3a2211'/>${usta}<circle cx='24' cy='65' r='7' fill='#ff9aa8' opacity='.5'/><circle cx='76' cy='65' r='7' fill='#ff9aa8' opacity='.5'/></svg>`;}
/* ---------- pomocné ---------- */
function fm(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'&nbsp;').replace('-','−');}
function grp(n,e,x){var h=`<div class='skup${n>10?' mid':''}'>`;for(var i=0;i<n;i+=5){h+=`<div class='rad'>`;for(var j=i;j<Math.min(n,i+5);j++)h+=`<span class='o${j>=n-(x||0)?' x':''}' style='animation-delay:${j*0.05}s'>${e}</span>`;h+='</div>';}return h+'</div>';}
function mrizka(a,b,e){var h=`<div class='skup mn'>`;for(var i=0;i<a;i++){h+=`<div class='rad'>`;for(var j=0;j<b;j++)h+=`<span class='o' style='animation-delay:${(i*b+j)*0.03}s'>${e}</span>`;h+='</div>';}return h+'</div>';}
function numOpts(c,lo,hi,k){var s=[c],g=0;while(s.length<k&&g++<200){var v=c+R(-3,3);if(v>=lo&&v<=hi&&s.indexOf(v)<0)s.push(v);}for(var v2=lo;s.length<k&&v2<=hi;v2++)if(s.indexOf(v2)<0)s.push(v2);return shuffle(s).map(function(v){return{h:''+v,ok:v===c};});}
function nOpts(c,neg,suf){suf=suf||'';var d=[1,-1,2,-2];if(Math.abs(c)>=10)d.push(5,-5,10,-10);if(Math.abs(c)>=150)d.push(100,-100,50,-50);if(Math.abs(c)>=1500)d.push(1000,-1000);var s=[c];shuffle(d).forEach(function(x){var v=c+x;if(s.length<4&&(neg||v>=0)&&s.indexOf(v)<0)s.push(v);});var k=1;while(s.length<4){if(s.indexOf(c+k)<0)s.push(c+k);k++;}return shuffle(s).map(function(v){return{h:fm(v)+suf,ok:v===c};});}
function eq(a,op,b){return{q:fm(a)+' '+op+' '+fm(b)+' = ?',s:[V('kolikje'),a,OPW[op],b]};}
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
function obdSvg(a,b){var w=30+a*Math.min(14,170/Math.max(a,b)),h=20+b*Math.min(10,100/Math.max(a,b));return `<svg class='obd' viewBox='0 0 260 170'><rect x='20' y='15' width='${w}' height='${h}' fill='#ffd27a' stroke='#ff9600' stroke-width='4'/><text x='${20+w/2}' y='${h+38}' text-anchor='middle' font-size='20' font-weight='900'>${a} cm</text><text x='${w+30}' y='${15+h/2+7}' font-size='20' font-weight='900'>${b} cm</text></svg>`;}
function roman(n){var m=[[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']],r='';m.forEach(function(p){while(n>=p[0]){r+=p[1];n-=p[0];}});return r;}
function F(v,n){return SK(n,v);}
/* ---------- generátory ---------- */
var G={
count:function(lo,hi){hi=Math.min(20,hi+BOOST*4);lo=Math.min(lo+BOOST*2,hi);var n=R(lo,hi),e=pick(OBJ);return{key:'c'+n+e,s:[V('kolikjich')],v:grp(n,e),tap:1,o:numOpts(n,0,Math.max(hi,5),4)};},
cislo:function(max){var n=R(0,max);return{key:'n'+n,s:[V('najdi'),n],v:`<div class='velke'>🔎</div>`,o:numOpts(n,0,max,4)};},
vice:function(max,mene){max+=BOOST*3;var a=R(1,max),b=R(1,max);if(a==b)b=a<max?a+1:a-1;var e=pick(OBJ);return{key:'v'+a+'_'+b+mene,s:[V(mene?'mene':'vic')],cls:'skupiny',o:shuffle([{h:grp(a,e),ok:mene?a<b:a>b},{h:grp(b,e),ok:mene?b<a:b>a}])};},
scit:function(max,vis){max+=BOOST*5;if(BOOST)vis=false;var a=R(1,max-1),b=R(1,max-a),e=pick(OBJ),t=eq(a,'+',b);t.key='s'+a+'+'+b;t.v=vis?grp(a,e)+`<div class='znak'>+</div>`+grp(b,e):'';t.o=numOpts(a+b,0,max,4);return t;},
odc:function(max,vis){max+=BOOST*5;if(BOOST)vis=false;var a=R(2,max),b=R(1,a),e=pick(OBJ),t=eq(a,'−',b);t.key='o'+a+'-'+b;t.v=vis?grp(a,e,b):'';t.o=numOpts(a-b,0,max,4);return t;},
por:function(max){max=max*(1+2*BOOST);var a=R(0,max),b=Math.random()<0.2?a:R(0,max);return{key:'p'+a+'_'+b,s:[a,'a',b,'Které znaménko patří doprostřed?'],q:'Které znaménko patří doprostřed?',v:`<div class='rovnice'><span>${a}</span><span class='otaz'>?</span><span>${b}</span></div>`,cls:'znamenka',o:[{h:'&lt;',ok:a<b},{h:'=',ok:a==b},{h:'&gt;',ok:a>b}]};},
rada:function(d){var st,s;if(d==0){st=1;s=R(0,6);}else if(d==1){st=pick([2,-1]);s=st>0?R(0,6):R(6,10);}else{st=pick([2,5,10]);s=st==2?2*R(0,4):st*R(0,2);}
if(BOOST){s+=BOOST*7;st*=2;}
var arr=[],i;for(i=0;i<5;i++)arr.push(s+i*st);var mi=R(1,3),ans=arr[mi];
var cand=shuffle([ans+Math.abs(st),ans-Math.abs(st),ans+1,ans-1,ans+2,ans+3].filter(function(v,k,a){return v>=0&&v!=ans&&a.indexOf(v)==k;})).slice(0,3);
return{key:'r'+arr.join(',')+mi,s:arr.map(function(v,k){return k==mi?'kolik':v;}).concat([V('chybi')]),q:V('chybi'),v:`<div class='rada'>`+arr.map(function(v,k){return k==mi?`<span class='otaz'>?</span>`:`<span>${v}</span>`;}).join('')+'</div>',o:shuffle([ans].concat(cand)).map(function(v){return{h:''+v,ok:v===ans};})};},
dopl:function(t){t=t*(1+BOOST);var a=R(1,t-1),e=pick(OBJ);return{key:'d'+a+'_'+t,s:[a,'plus','kolik','se rovná',t],q:a+' + ? = '+t,v:grp(a,e),o:numOpts(t-a,0,t,4)};},
tvar:function(d){var c=pick(['#ff4b4b','#1cb0f6','#58cc02','#ff9600','#ce82ff']);
var all=[{n:'kruh',s:0,f:kruh},{n:'čtverec',s:4,f:function(c){return poly(4,c);}},{n:'obdélník',s:4,f:obd},{n:'trojúhelník',s:3,f:function(c){return poly(3,c);}},{n:'pětiúhelník',s:5,f:function(c){return poly(5,c);}},{n:'šestiúhelník',s:6,f:function(c){return poly(6,c);}}];
var pool=d==0?all.slice(0,4):all,t=pick(pool);
if(d>=1&&t.s>0&&Math.random()<0.5)return{key:'t'+t.n+'s',s:[V('stran')],v:t.f(c),o:numOpts(t.s,3,7,4)};
return{key:'t'+t.n,s:[V('tvar')],v:t.f(c),cls:'skupiny',o:shuffle([t].concat(shuffle(pool.filter(function(x){return x!==t;})).slice(0,3))).map(function(x){return{h:x.n,ok:x===t};})};},
hod:function(d,mm,five){var h=R(1,12),m=0;if(mm)m=pick([0,15,30,45]);else if(d==1)m=pick([0,30]);else if(d==2)m=pick([0,15,30,45]);if(five||BOOST)m=pick([0,5,10,15,20,25,30,35,40,45,50,55]);
function f(h,m){return h+':'+(m<10?'0':'')+m;}
var ok=f(h,m),s=[ok];[f(h,m==0?30:0),f(h%12+1,m),f(h==1?12:h-1,m)].forEach(function(x){if(s.indexOf(x)<0)s.push(x);});
while(s.length<4){var x=f(R(1,12),pick([0,30]));if(s.indexOf(x)<0)s.push(x);}
return{key:'h'+ok,s:[V('hodin')],v:hodiny(h,m),o:shuffle(s).map(function(x){return{h:x,ok:x===ok};})};},
arit:function(op,r1,r2,vis){var a,b,ans,mu=BOOST?Math.pow(3,BOOST):1;if(op=='+'||op=='−'){r1=[r1[0],r1[1]*mu];r2=[r2[0],r2[1]*mu];}else{r1=[r1[0],r1[1]*mu];r2=[r2[0],r2[1]+BOOST*3];}
if(op=='+'){a=R(r1[0],r1[1]);b=R(r2[0],r2[1]);ans=a+b;}
else if(op=='−'){a=R(r1[0],r1[1]);b=R(r2[0],Math.min(r2[1],a));ans=a-b;}
else if(op=='×'){a=R(r1[0],r1[1]);b=R(r2[0],r2[1]);ans=a*b;}
else{b=R(r2[0],r2[1]);ans=R(r1[0],r1[1]);a=b*ans;}
var t=eq(a,op,b);t.key=a+op+b;t.o=nOpts(ans);if(vis&&op=='×'&&a<=6&&b<=10)t.v=mrizka(a,b,pick(OBJ));return t;},
nasob:function(tab,vis,del){if(BOOST)tab=tab.concat([11,12,13].slice(0,BOOST+1));var a=pick(tab),b=R(1,10+BOOST*2);if(del){var t=eq(a*b,':',a);t.key=a*b+':'+a;t.o=nOpts(b);return t;}if(Math.random()<0.5){var x=a;a=b;b=x;}var t2=eq(a,'×',b);t2.key=a+'x'+b;t2.o=nOpts(a*b);if(vis&&a<=6&&b<=10)t2.v=mrizka(a,b,pick(OBJ));return t2;},
zbyt:function(){var b=R(4,9+BOOST*3),k=R(2,9+BOOST*5),r=R(1,b-1),a=b*k+r;return{key:'z'+a+':'+b,s:['Jaký je zbytek po dělení',a,'děleno',b],q:'Zbytek: '+a+' : '+b+' = ?',o:numOpts(r,0,b-1,4)};},
mist:function(mode,digs,nb){if(!nb){if(mode==0&&BOOST){mode=1;digs=3;}if(mode==1)digs=Math.min(7,digs+BOOST);}if(mode==0){var t=R(1,9),j=R(0,9);return{key:'m'+t+j,s:['Které číslo má',t,DES[t==1?0:t<5?1:2]+' a',j,SK(j,JED)+'?'],q:'Které číslo má '+t+' '+SK(t,DES)+' a '+j+' '+SK(j,JED)+'?',o:numOpts(t*10+j,10,99,4)};}
var N=R(Math.pow(10,digs-1),Math.pow(10,digs)-1),str=String(N),p=R(0,digs-1),dg=+str[p];if(dg==0)return G.mist(mode,digs,1);var val=dg*Math.pow(10,digs-1-p),vs=[val];for(var k=0;k<=digs&&vs.length<4;k++){var v=dg*Math.pow(10,k);if(vs.indexOf(v)<0)vs.push(v);}
return{key:'m'+N+dg+p,s:['Jaká je hodnota číslice',dg,'v čísle',N],q:'Jaká je hodnota číslice '+dg+' v čísle '+fm(N)+'?',o:shuffle(vs).map(function(v){return{h:fm(v),ok:v===val};})};},
sudl:function(max){max=max*(1+BOOST*9);var sud=Math.random()<0.5,c=R(1,max),o=[],i;if((c%2==0)!=sud)c++;o=[c];while(o.length<4){var v=R(1,max);if((v%2==0)!=sud&&o.indexOf(v)<0)o.push(v);}return{key:'sl'+c+sud,s:[sud?'Které číslo je sudé?':'Které číslo je liché?'],o:shuffle(o).map(function(v){return{h:''+v,ok:v===c};})};},
penize:function(d){var C=[1,2,5,10,20,50],B=[100,200,500],n=R(2,(d==0?3:d==1?4:5)+BOOST*2),items=[],sum=0,i;for(i=0;i<n;i++){var v=d==2&&Math.random()<0.4?pick(B):pick(d==0?[1,2,5,10]:C);items.push(v);sum+=v;}
return{key:'pe'+items.join(','),s:['Kolik korun je to dohromady?'],v:`<div class='penize'>`+items.map(function(v){return v>=100?`<span class='bankovka'>${v}&nbsp;Kč</span>`:`<span class='mince'>${v}</span>`;}).join('')+'</div>',o:nOpts(sum,false,' Kč')};},
jedn:function(gr){var P=[['m','cm',100,[1,5]]];if(gr>=3)P.push(['km','m',1000,[1,9]],['kg','g',1000,[1,5]],['h','min',60,[1,5]],['cm','mm',10,[1,9]]);if(gr>=4)P.push(['min','s',60,[1,5]],['l','dl',10,[1,9]],['m','dm',10,[1,9]]);
var p=pick(P),n=R(p[3][0],p[3][1]+BOOST*4);return{key:'j'+p[0]+n,s:['Kolik '+UJ[p[1]][2]+' je',n,SK(n,UJ[p[0]])+'?'],q:'Kolik '+p[1]+' je '+n+' '+p[0]+'?',o:nOpts(n*p[2])};},
obv:function(d,obsah){var kv=Math.random()<0.4,a=R(2,(d==0?6:10)+BOOST*4),b=kv?a:R(2,(d==0?6:10)+BOOST*4);if(!kv&&a==b)b++;var ans=obsah?a*b:2*(a+b);
return{key:'ob'+a+'_'+b+obsah,s:[(obsah?'Jaký je obsah ':'Jaký je obvod ')+(kv?'čtverce?':'obdélníku?')],v:obdSvg(a,b),o:nOpts(ans,false,obsah?' cm&sup2;':' cm')};},
zlom:function(d){var N=[2,3,4,5,6,8,10].concat(BOOST?[12,20]:[]),n=pick(d==0?[2,3,4]:N),k=R(1,n-1),vs=[[k,n]],g=0;while(vs.length<4&&g++<100){var kk=R(1,n-1),nn=pick(N);if(nn<=kk)continue;if(kk*n==k*nn)continue;if(vs.some(function(x){return x[0]==kk&&x[1]==nn;}))continue;vs.push([kk,nn]);}
return{key:'zl'+k+'_'+n,s:['Jaká část je vybarvená?'],v:pie(n,k),o:shuffle(vs).map(function(x){return{h:frac(x[0],x[1]),ok:x[0]==k&&x[1]==n};})};},
zlz:function(mx){var k=R(2,mx),m=R(2,10+BOOST*10),n=k*m;return{key:'zz'+n+'_'+k,s:['Rozděl',n,'na',k,'stejné díly. Kolik je v jednom dílu?'],q:'Rozděl '+fm(n)+' na '+k+' stejné díly. Kolik je v jednom dílu?',o:nOpts(m)};},
zaokr:function(lvl,max){lvl=Math.min(5,lvl+BOOST);var u=Math.pow(10,lvl),n=R(u+1,Math.min(u*100-1,max||1e9)),ans=Math.round(n/u)*u,W=['','na desítky.','na stovky.','na tisíce.','na desetisíce.','na statisíce.'][lvl];return{key:'za'+n+lvl,s:['Zaokrouhli',n,W],q:'Zaokrouhli '+fm(n)+' '+W,o:nOpts(ans)};},
zap:function(){var a=R(-9-BOOST*10,9+BOOST*10),b=R(1,9+BOOST*10),plus=Math.random()<0.5,ans=plus?a+b:a-b,t=eq(a,plus?'+':'−',b);t.key='zp'+a+plus+b;t.v=`<div class='velke'>🌡️</div>`;t.o=nOpts(ans,true);return t;},
rim:function(mx){mx+=BOOST*30;var n=R(1,mx);return{key:'ri'+n,s:['Které číslo je zapsané římskými číslicemi?'],v:`<div class='rim'>${roman(n)}</div>`,o:numOpts(n,Math.max(1,n-4),n+4,4)};},
desc:function(mode){if(mode==0){var a=R(1,99),b=R(1,99);if(a==b)b++;var x=dec(a,pick([1,2])),y=dec(b,pick([1,2]));var fa=parseFloat(x.replace(',','.')),fb=parseFloat(y.replace(',','.'));if(fa==fb)return G.desc(0);return{key:'dc'+x+y,s:[{d:x},'a',{d:y},'Které číslo je větší?'],q:'Které číslo je větší?',v:'',cls:'skupiny',o:shuffle([{h:x,ok:fa>fb},{h:y,ok:fb>fa}])};}
var p=R(1,2),a2=R(11,99),b2=R(11,99),x2=dec(a2*(p==1?1:1),1),y2=dec(b2,1),t=eq(0,'+',0);var A1=a2/10,B1=b2/10;var sum=Math.round((A1+B1)*10);
return{key:'ds'+a2+'_'+b2,s:[V('kolikje'),{d:x2},'plus',{d:y2}],q:x2+' + '+y2+' = ?',o:shuffle([sum,sum+1,sum-1,sum+10]).map(function(v){return{h:dec(v,1),ok:v===sum};})};},
zd:function(){var P=[[1,2,'0,5'],[1,4,'0,25'],[3,4,'0,75'],[1,5,'0,2'],[1,10,'0,1'],[3,10,'0,3']],p=pick(P),o=shuffle(P.filter(function(x){return x!==p;})).slice(0,3).map(function(x){return{h:x[2],ok:false};});o.push({h:p[2],ok:true});return{key:'zd'+p[2],s:['Které desetinné číslo se rovná zlomku na obrázku?'],v:frac(p[0],p[1]),o:shuffle(o)};},
proc:function(){var P=[['Kolik procent je jedna polovina?',50],['Kolik procent je jedna čtvrtina?',25],['Kolik procent je jedna desetina?',10],['Kolik procent je tři čtvrtiny?',75],['Kolik procent je jedna pětina?',20]],p=pick(P);return{key:'pr'+p[1],s:[p[0]],o:shuffle([50,25,10,75,20,100].filter(function(v){return v!=p[1];})).slice(0,3).concat([p[1]]).map(function(v){return{h:v+' %',ok:v===p[1]};}).sort(function(){return Math.random()-0.5;})};},
nasobky:function(){if(Math.random()<0.35){var pr=[2,3,5,7,11,13,17,19,23,29,31],nepr=[9,15,21,25,27,33,35,39,45,49,51],p=pick(pr),o=[p].concat(shuffle(nepr).slice(0,3));return{key:'pm'+p,s:['Které číslo je prvočíslo?'],o:shuffle(o).map(function(v){return{h:''+v,ok:v===p};})};}
var k=R(2,9+BOOST*3),c=k*R(2,12+BOOST*8),o2=[c],g=0;while(o2.length<4&&g++<200){var v=R(5,110+BOOST*90);if(v%k!=0&&o2.indexOf(v)<0)o2.push(v);}return{key:'nk'+k+'_'+c,s:['Které číslo je násobkem čísla v rámečku?'],v:`<div class='rim'>${k}</div>`,o:shuffle(o2).map(function(v){return{h:''+v,ok:v===c};})};},
objem:function(){var a=R(2,6+BOOST*3),b=R(2,6+BOOST*3),c=R(2,6+BOOST*3);return{key:'ov'+a+b+c,s:['Jaký je objem kvádru?'],v:`<div class='rim'>📦 ${a}×${b}×${c} cm</div>`,o:nOpts(a*b*c,false,' cm&sup3;')};},
graf:function(){var em=['🍎','🍌','🍇','🍓'],v=[],i;for(i=0;i<4;i++)v.push(R(1,9));var sv=`<svg class='graf' viewBox='0 0 240 150'>`;for(i=0;i<4;i++)sv+=`<rect x='${20+i*55}' y='${130-v[i]*12}' width='40' height='${v[i]*12}' fill='${['#ff4b4b','#ffc800','#ce82ff','#ff7aa8'][i]}' rx='4'/><text x='${40+i*55}' y='146' text-anchor='middle' font-size='16'>${em[i]}</text>`;sv+='</svg>';
if(Math.random()<0.5){var mx=Math.max.apply(null,v);if(v.filter(function(x){return x==mx;}).length>1)return G.graf();var bi=v.indexOf(mx);return{key:'g'+v.join('')+'m',s:['Který sloupec je nejvyšší?'],v:sv,o:em.map(function(e,k){return{h:e,ok:k==bi};})};}
var sum=v[0]+v[1]+v[2]+v[3];return{key:'g'+v.join('')+'s',s:['Kolik je všeho dohromady?'],v:sv,o:nOpts(sum)};},
slovni:function(gr,d,kind){var M={1:[10,15,20],2:[30,60,100],3:[100,300,1000],4:[500,2000,9000],5:[1000,5000,9999]}[gr][d],N=pick(JMENA),V=pick(VYR),M9=(M=Math.min(M*(1+BOOST),9999)),z=N.z?'a':'',ks=kind||pick(gr==1?['add','sub']:gr==2?['add','sub','mul']:gr==3?['add','sub','mul','div']:gr==4?['add','sub','mul','div','two']:['mul','div','two','two']);
function Fo(n){return SK(n,V)+'.';}
if(ks=='add'){var a=R(Math.floor(M/4)+1,Math.floor(M*0.6)),b=R(1,Math.floor(M*0.4));return{key:'sa'+N.n+a+b+V[0],s:[N.n+' má',a,Fo(a),(N.z?'Dostala':'Dostal')+' ještě',b,Fo(b),'Kolik '+V[2]+' má '+N.n+' teď?'],o:nOpts(a+b)};}
if(ks=='sub'){var a1=R(Math.floor(M/3)+2,M),b1=R(1,a1-1);return{key:'ss'+N.n+a1+b1+V[0],s:[N.n+' měl'+z,a1,Fo(a1),(N.z?'Dala':'Dal')+' kamarádovi',b1,Fo(b1),'Kolik '+V[2]+' zbylo '+N.d+'?'],o:nOpts(a1-b1)};}
if(ks=='mul'){var a2=R(2,gr<3?5:gr==3?9:20),b2=R(2,gr<3?5:9);return{key:'sm'+a2+'_'+b2+V[0],s:['V každé krabici je',a2,Fo(a2),'Kolik '+V[2]+' je celkem ve',b2,'krabicích?'],o:nOpts(a2*b2)};}
if(ks=='div'){var b3=R(2,5),k=R(2,gr<4?5:10),a3=b3*k;return{key:'sd'+a3+'_'+b3+V[0],s:[N.n+' má',a3,Fo(a3),'Rozdělí je stejně mezi',b3,b3<5?'děti.':'dětí.','Kolik jich dostane každé dítě?'],o:nOpts(k)};}
var a4=R(Math.floor(M/4)+1,Math.floor(M*0.6)),b4=R(1,Math.floor(M*0.4)),c4=R(1,a4+b4-1);return{key:'s2'+N.n+a4+b4+c4+V[0],s:[N.n+' má',a4,Fo(a4),(N.z?'Dostala':'Dostal')+' ještě',b4,Fo(b4),(N.z?'Dala':'Dal')+' kamarádovi',c4,Fo(c4),'Kolik '+V[2]+' zbylo '+N.d+'?'],o:nOpts(a4+b4-c4)};}
};

var DNYN=['pondělí','úterý','středa','čtvrtek','pátek','sobota','neděle'],MESN=['leden','únor','březen','duben','květen','červen','červenec','srpen','září','říjen','listopad','prosinec'];
var PROCW={10:'deset procent z čísla',20:'dvacet procent z čísla',25:'dvacet pět procent z čísla',50:'padesát procent z čísla',75:'sedmdesát pět procent z čísla'};
var PEM=['🍎','🍌','🍇','⭐','🌙','🐶','🐱','🔴','🔵','🟢'],KAT=[['🍎','🍌','🍇','🍓','🍒','🍐'],['🐶','🐱','🐭','🐰','🦊','🐻'],['🚗','🚌','🚲','🚂','✈️','🚢'],['👕','👖','🧦','🧢','👗','🧤'],['⚽','🏀','🎾','🏐','🏈','🎱']];
function gcd(a,b){return b?gcd(b,a%b):a;}
function cs(v){return String(+v.toFixed(4)).replace('.',',');}
function osaSvg(lo,hi,step,v){var W=260,x=function(t){return 20+(t-lo)/(hi-lo)*W;},s=`<svg class='osa' viewBox='0 0 300 90'><line x1='20' y1='60' x2='280' y2='60' stroke='#2b3a55' stroke-width='4' stroke-linecap='round'/>`;for(var t=lo;t<=hi;t+=step)s+=`<line x1='${x(t)}' y1='52' x2='${x(t)}' y2='68' stroke='#2b3a55' stroke-width='3'/>`;return s+`<text x='20' y='86' text-anchor='middle' font-size='14' font-weight='900'>${fm(lo)}</text><text x='280' y='86' text-anchor='middle' font-size='14' font-weight='900'>${fm(hi)}</text><path d='M${x(v)-9},18 L${x(v)+9},18 L${x(v)},44 Z' fill='#ff4b4b'/></svg>`;}
function uhelSvg(deg){var r=deg*Math.PI/180,x=85+75*Math.cos(r),y=110-75*Math.sin(r);return `<svg class='uhel' viewBox='0 0 170 130'><line x1='85' y1='110' x2='160' y2='110' stroke='#2b3a55' stroke-width='5' stroke-linecap='round'/><line x1='85' y1='110' x2='${x}' y2='${y}' stroke='#2b3a55' stroke-width='5' stroke-linecap='round'/><path d='M115,110 A30,30 0 0,0 ${85+30*Math.cos(r)},${110-30*Math.sin(r)}' fill='none' stroke='#ff9600' stroke-width='4'/></svg>`;}
function mrizSvg(px,py){var s=`<svg class='souradnice' viewBox='0 0 240 240'>`,i;for(i=0;i<=5;i++){s+=`<line x1='${30+i*36}' y1='30' x2='${30+i*36}' y2='210' stroke='#bfe3ff' stroke-width='2'/><line x1='30' y1='${30+i*36}' x2='210' y2='${30+i*36}' stroke='#bfe3ff' stroke-width='2'/><text x='${30+i*36}' y='228' text-anchor='middle' font-size='14' font-weight='900'>${i}</text><text x='16' y='${214-i*36}' text-anchor='middle' font-size='14' font-weight='900'>${i}</text>`;}return s+`<line x1='30' y1='210' x2='215' y2='210' stroke='#2b3a55' stroke-width='4'/><line x1='30' y1='210' x2='30' y2='25' stroke='#2b3a55' stroke-width='4'/><circle cx='${30+px*36}' cy='${210-py*36}' r='9' fill='#ff4b4b' stroke='#fff' stroke-width='3'/></svg>`;}
function trSvg(a,h){var bw=40+a*14,hh=30+h*10,off=Math.round(bw*0.35);return `<svg class='obd' viewBox='0 0 260 170'><path d='M20,150 L${20+bw},150 L${20+off},${150-hh} Z' fill='#ffd27a' stroke='#ff9600' stroke-width='4'/><line x1='${20+off}' y1='${150-hh}' x2='${20+off}' y2='150' stroke='#2b3a55' stroke-width='3' stroke-dasharray='6 5'/><text x='${20+bw/2}' y='166' text-anchor='middle' font-size='18' font-weight='900'>${a} cm</text><text x='${24+off}' y='${150-hh/2}' font-size='18' font-weight='900'>${h} cm</text></svg>`;}
function kruhSvg(txt,diam){return `<svg class='kol' viewBox='0 0 120 120'><circle cx='60' cy='60' r='48' fill='#d6efff' stroke='#1cb0f6' stroke-width='4'/><line x1='${diam?12:60}' y1='60' x2='108' y2='60' stroke='#2b3a55' stroke-width='4'/><circle cx='60' cy='60' r='4' fill='#2b3a55'/><text x='${diam?60:84}' y='50' text-anchor='middle' font-size='18' font-weight='900'>${txt}</text></svg>`;}
Object.assign(G,{
pred:function(max){var za=Math.random()<0.5,n=R(za?0:1,max-(za?1:0));return{key:'pr'+n+za,s:[za?'Které číslo je za číslem':'Které číslo je před číslem',n],q:(za?'Které číslo je za číslem ':'Které číslo je před číslem ')+n+'?',o:numOpts(za?n+1:n-1,0,max,4)};},
dvoj:function(max,mode){max=max*(1+BOOST);var pul=mode==1||(mode==2&&Math.random()<0.5);if(pul){var r=R(1,Math.floor(max/2));return{key:'dp'+r,s:['Kolik je polovina čísla',r*2],o:nOpts(r)};}var a=R(1,Math.floor(max/2));return{key:'dd'+a,s:['Kolik je dvojnásobek čísla',a],o:nOpts(a*2)};},
tri:function(max){max=max*(1+BOOST);var a=R(1,max-2),b=R(1,max-a-1),c=R(1,max-a-b);return{key:'t3'+a+'_'+b+'_'+c,q:fm(a)+' + '+fm(b)+' + '+fm(c)+' = ?',s:[V('kolikje'),a,'plus',b,'plus',c],o:nOpts(a+b+c)};},
nezn:function(op,max){max=max*(1+BOOST*2);var a,b,c;if(op=='+'){a=R(1,max-1);c=R(a+1,max);b=c-a;return{key:'n+'+a+'_'+c,q:a+' + ? = '+fm(c),s:[a,'plus','kolik','se rovná',c],o:nOpts(b)};}
if(op=='\u2212'){a=R(2,max);b=R(1,a-1);c=a-b;return{key:'n-'+a+'_'+c,q:fm(a)+' \u2212 ? = '+c,s:[a,'minus','kolik','se rovná',c],o:nOpts(b)};}
a=R(2,9);b=R(2,10+BOOST*2);c=a*b;return{key:'n*'+a+'_'+b,q:a+' \u00d7 ? = '+c,s:[a,'krát','kolik','se rovná',c],o:nOpts(b)};},
dny:function(mode){var po=Math.random()<0.5,i=R(0,mode?11:6),N=mode?MESN:DNYN,P=mode?MESP:DNYP,V=mode?MESV:DNYV,n=N.length,ans=N[(po?i+1:i-1+n)%n],o=[ans],g=0;while(o.length<4&&g++<100){var x=pick(N);if(o.indexOf(x)<0)o.push(x);}var w=(mode?'Který měsíc je ':'Jaký den je ')+(po?'po':'před');return{key:'dn'+mode+i+po,s:[w,(po?P:V)[i]+'?'],q:w+' '+(po?P:V)[i]+'?',o:shuffle(o).map(function(x){return{h:x,ok:x===ans};})};},
vzor:function(){var pool=shuffle(PEM),A=pool[0],B=pool[1],C=pool[2],pats=[[A,B],[A,A,B],[A,B,C],[A,B,B],[A,B,A,C]],P=pick(pats.slice(0,BOOST>0?5:3+(Math.random()<0.5?1:0))),L2=P.length,k=R(1,L2-1),seq=[],i;for(i=0;i<2*L2+k;i++)seq.push(P[i%L2]);var ans=P[k%L2],o=[ans];P.concat(pool.slice(3)).forEach(function(x){if(o.length<4&&o.indexOf(x)<0)o.push(x);});
return{key:'vz'+seq.join('')+k,s:['Co patří na další místo?'],q:'Co patří na další místo?',v:`<div class='rada'>`+seq.map(function(x){return `<span>${x}</span>`;}).join('')+`<span class='otaz'>?</span></div>`,o:shuffle(o).map(function(x){return{h:x,ok:x===ans};})};},
navic:function(){var c=shuffle(KAT),a=shuffle(c[0]).slice(0,3),b=pick(c[1]),ans=b,o=a.concat([b]);return{key:'nv'+o.join(''),s:['Co sem nepatří?'],o:shuffle(o).map(function(x){return{h:x,ok:x===ans};})};},
logika:function(d){return Math.random()<0.5?G.vzor():G.navic();},
osa:function(lo,hi,step){var n=(hi-lo)/step,k=R(1,n-1),v=lo+k*step,c=[v-step,v+step,v-2*step,v+2*step,v+3*step].filter(function(x){return x>=0&&x!=v;}),o=[v].concat(shuffle(c).slice(0,3));return{key:'os'+lo+hi+v,s:['Které číslo ukazuje šipka?'],v:osaSvg(lo,hi,step,v),o:shuffle(o).map(function(x){return{h:fm(x),ok:x===v};})};},
poradi:function(types){var t=pick(types),m=BOOST*6,a,b,c,d,ans,q,s;
if(t==0){a=R(2,9+m);b=R(2,9);c=R(2,9);ans=a+b*c;q=a+' + '+b+' \u00d7 '+c;s=[a,'plus',b,'krát',c];}
else if(t==1){a=R(2,9);b=R(2,9);c=R(2,9+m);ans=a*b+c;q=a+' \u00d7 '+b+' + '+c;s=[a,'krát',b,'plus',c];}
else if(t==2){b=R(2,9);c=R(2,9);a=R(b*c,b*c+20+m);ans=a-b*c;q=a+' \u2212 '+b+' \u00d7 '+c;s=[a,'minus',b,'krát',c];}
else if(t==3){a=R(3,9);b=R(3,9);c=R(1,a*b);ans=a*b-c;q=a+' \u00d7 '+b+' \u2212 '+c;s=[a,'krát',b,'minus',c];}
else{a=R(2,9);b=R(2,9);c=R(2,9);d=R(2,9);ans=a*b+c*d;q=a+' \u00d7 '+b+' + '+c+' \u00d7 '+d;s=[a,'krát',b,'plus',c,'krát',d];}
return{key:'po'+q,q:q+' = ?',s:[V('kolikje')].concat(s),o:nOpts(ans)};},
prumer:function(){var cnt=Math.random()<0.5?3:4,m=R(4,20+BOOST*20),nums=[],sum=0,i;for(i=0;i<cnt-1;i++){var x=m+R(-3,3);nums.push(x);sum+=x;}nums.push(m*cnt-sum);return{key:'pm'+nums.join(','),s:['Jaký je průměr čísel'].concat(nums),q:'Jaký je průměr čísel '+nums.join(', ')+'?',o:nOpts(m)};},
uhly:function(){var T=[['ostrý',[20,35,45,60,75]],['pravý',[90]],['tupý',[105,120,135,150,165]],['přímý',[180]]],t=pick(T),deg=pick(t[1]);return{key:'uh'+deg,s:['Jaký je tento úhel?'],v:uhelSvg(deg),o:shuffle(T).map(function(x){return{h:x[0],ok:x===t};})};},
souradnice:function(){var x=R(1,5),y=R(1,5),cand=[[x,y],[y,x],[x,y%5+1],[x%5+1,y],[x,Math.max(0,y-1)]],o=[],i;for(i=0;i<cand.length&&o.length<4;i++){var k=cand[i];if(!o.some(function(z){return z[0]==k[0]&&z[1]==k[1];}))o.push(k);}return{key:'so'+x+y,s:['Jaké jsou souřadnice bodu?'],v:mrizSvg(x,y),o:shuffle(o).map(function(k){return{h:'('+k[0]+', '+k[1]+')',ok:k[0]==x&&k[1]==y};})};},
zlsc:function(){var n=R(4,10+BOOST*2),a=R(1,n-2),b=R(1,n-1-a),s=a+b,c=[[s,n],[s,2*n],[s+1,n],[Math.max(1,s-1),n],[a,n+b]],o=[],i;for(i=0;i<c.length&&o.length<4;i++){if(!o.some(function(z){return z[0]==c[i][0]&&z[1]==c[i][1];}))o.push(c[i]);}return{key:'zs'+a+b+n,s:['Kolik je',a,'lomeno',n,'plus',b,'lomeno',n],v:frac(a,n)+`<div class='znak'>+</div>`+frac(b,n),o:shuffle(o).map(function(z){return{h:frac(z[0],z[1]),ok:z[0]==s&&z[1]==n};})};},
procz:function(){var p=pick([10,20,25,50,75]),base={10:10,20:5,25:4,50:2,75:4}[p],n=R(2,Math.floor((20+BOOST*20)/1))*base;return{key:'pz'+p+n,s:[V('kolikje'),PROCW[p],n],q:'Kolik je '+p+' % z čísla '+n+'?',o:nOpts(n*p/100)};},
desn:function(){var A=R(11,99+BOOST*100),op=pick([10,100,0.1]),x=cs(A/10),ans=op==0.1?A/100:A*op/10,o=[ans,ans*10,ans/10,op==100?ans/10:ans*100].filter(function(v,k,arr){return arr.indexOf(v)==k;});var g=0;while(o.length<4&&g++<20)o.push(+(ans+g/10).toFixed(4));return{key:'dn'+A+op,s:[V('kolikje'),{d:x},op==0.1?'děleno':'krát',op==0.1?10:op],q:x+(op==0.1?' : 10':' \u00d7 '+op)+' = ?',o:shuffle(o.slice(0,4)).map(function(v){return{h:cs(v),ok:v===ans};})};},
desodc:function(){var A=R(21,99+BOOST*100),B=R(1,A-1),x=cs(A/10),y=cs(B/10),r=A-B;return{key:'do'+A+'_'+B,s:[V('kolikje'),{d:x},'minus',{d:y}],q:x+' \u2212 '+y+' = ?',o:shuffle([r,r+1,r-1,r+10].filter(function(v){return v>0;})).map(function(v){return{h:cs(v/10),ok:v===r};})};},
zaokrd:function(){var v=R(101,9999),des=Math.random()<0.5,x=cs(v/100),W=des?'na desetiny.':'na celá čísla.',ans,fmt,cand;if(des){ans=Math.round(v/10);fmt=function(q){return cs(q/10);};cand=[Math.floor(v/10),ans+1,ans-1,Math.round(v/100)*10,ans+2];}else{ans=Math.round(v/100);fmt=function(q){return cs(q);};cand=[Math.floor(v/100),ans+1,ans-1,ans+2,ans+3];}var o=[ans];cand.forEach(function(q){if(o.length<4&&q>0&&o.indexOf(q)<0)o.push(q);});return{key:'zk'+v+des,s:['Zaokrouhli',{d:x},W],q:'Zaokrouhli '+x+' '+W,o:shuffle(o).map(function(q){return{h:fmt(q),ok:q===ans};})};},
zapC:function(){var a=R(-20,20),b=R(-20,20),plus=Math.random()<0.5,ans=plus?a+b:a-b,bs=b<0?'('+fm(b)+')':fm(b);return{key:'zc'+a+plus+b,s:[V('kolikje'),a,plus?'plus':'minus',b],q:fm(a)+' '+(plus?'+':'\u2212')+' '+bs+' = ?',o:nOpts(ans,true)};},
nsd:function(nsn){var g=R(2,9),a=g*R(2,6),b=g*R(2,6);if(a==b)b+=g;var gg=gcd(a,b),ll=a*b/gg;return{key:'ns'+a+'_'+b+nsn,s:[nsn?'Jaký je nejmenší společný násobek čísel':'Jaký je největší společný dělitel čísel',a,'a',b],q:(nsn?'Nejmenší společný násobek':'Největší společný dělitel')+' čísel '+a+' a '+b+'?',o:nOpts(nsn?ll:gg)};},
mocn:function(){var b=R(2,9),e=(b<=5&&Math.random()<0.4)?3:2;return{key:'mc'+b+e,s:[V('kolikje'),b,e==2?'na druhou':'na třetí'],q:b+(e==2?'\u00b2':'\u00b3')+' = ?',o:nOpts(Math.pow(b,e))};},
rovn:function(d){var x=R(1,12),a=R(2,9),b=R(1,20),t=d>=1?pick([0,1,2,3]):pick([0,1,2]),q,s,c;
if(t==0){c=x+b;q='x + '+b+' = '+c;s=['iks','plus',b,'se rovná',c];}else if(t==1){c=x-b;if(c<0){c=x;x=c+b;}q='x \u2212 '+b+' = '+c;s=['iks','minus',b,'se rovná',c];}else if(t==2){c=a*x;q=a+' \u00d7 x = '+c;s=[a,'krát','iks','se rovná',c];}else{c=a*x+b;q=a+' \u00d7 x + '+b+' = '+c;s=[a,'krát','iks','plus',b,'se rovná',c];}
return{key:'rv'+q,s:s,q:q+'  x = ?',o:nOpts(x)};},
trojc:function(){var a=pick([2,3,4]),p=R(5,30),b=R(5,10),c=a*p;return{key:'tc'+a+p+b,s:[a,'sešity stojí',c,'korun. Kolik stojí',b,'sešitů?'],o:nOpts(b*p)};},
obsTr:function(){var a=R(2,12),h=R(2,10);if(a*h%2)h++;return{key:'ot'+a+'_'+h,s:['Jaký je obsah trojúhelníku?'],v:trSvg(a,h),o:nOpts(a*h/2,false,' cm&sup2;')};},
kruhC:function(){var r=R(1,15),dm=Math.random()<0.5;return dm?{key:'kd'+r,s:['Jaký je průměr kružnice, když poloměr je',r],q:'Jaký je průměr kružnice, když poloměr je '+r+' cm?',v:kruhSvg(r+' cm',false),o:nOpts(2*r,false,' cm')}:{key:'kr'+r,s:['Jaký je poloměr kružnice, když průměr je',2*r],q:'Jaký je poloměr kružnice, když průměr je '+2*r+' cm?',v:kruhSvg(2*r+' cm',true),o:nOpts(r,false,' cm')};}
});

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
e9:function(d){return G.slovni(5,d);},
a13:function(d){return G.pred([10,15,20][d]);},
a14:function(d){return G.dvoj([10,16,20][d],d==0?0:2);},
a15:function(d){return G.tri([10,10,20][d]);},
a16:function(d){return G.nezn('+',[10,15,20][d]);},
a17:function(d){return G.dny(0);},
a18:function(d){return G.logika(d);},
b11:function(d){return G.dvoj([30,60,100][d],2);},
b12:function(d){return G.osa(0,[20,50,100][d],[1,5,10][d]);},
b13:function(d){return G.zaokr(1,99);},
b14:function(d){return G.nezn(pick(['+','\u2212']),[50,70,99][d]);},
b15:function(d){return G.dny(1);},
b16:function(d){return G.hod(d,false,true);},
b17:function(d){return G.tri([30,50,100][d]);},
b18:function(d){return G.logika(d);},
c12:function(d){return G.poradi(d==0?[0,1]:[0,1,2,3]);},
c13:function(d){return G.nezn('\u00d7',10);},
c14:function(d){return G.zaokr(d==0?1:2,999);},
c15:function(d){return G.zlz([4,6,10][d]);},
c16:function(d){return G.obv(d,true);},
c17:function(d){return G.hod(d,false,true);},
c18:function(d){return G.osa(0,1000,[100,50,20][d]);},
c19:function(d){return G.logika(d);},
d10:function(d){return G.arit('+',[[1000,5000],[5000,30000],[10000,90000]][d],[[100,900],[1000,9000],[1000,50000]][d]);},
d11:function(d){return G.nasobky();},
d12:function(d){return G.uhly();},
d13:function(d){return G.souradnice();},
d14:function(d){return G.prumer();},
d15:function(d){return G.poradi([0,1,2,3,4]);},
d16:function(d){return G.nezn(pick(['+','\u2212','\u00d7']),[100,500,1000][d]);},
d17:function(d){return G.osa(0,[1000,10000,100000][d],[100,1000,10000][d]);},
e10:function(d){return G.zlsc();},
e11:function(d){return G.procz();},
e12:function(d){return G.desn();},
e13:function(d){return G.desodc();},
e14:function(d){return G.zaokrd();},
e15:function(d){return Math.random()<0.5?G.uhly():G.obsTr();},
e16:function(d){return G.prumer();},
f1:function(d){return G.zapC();},
f2:function(d){return G.nsd(Math.random()<0.5);},
f3:function(d){return G.mocn();},
f4:function(d){return G.rovn(d);},
f5:function(d){return G.trojc();},
f6:function(d){return G.obsTr();},
f7:function(d){return G.kruhC();},
f8:function(d){return Math.random()<0.5?G.desn():G.desodc();},
f9:function(d){return G.poradi([2,3,4]);},
f10:function(d){return G.slovni(5,d);}
};
function advanced(q,a,tokens){return {key:q,s:tokens,q:q,o:nOpts(a,true)};}
GEN.g1=function(d){var a=R(2,8),b=R(2,9),k=R(2,4+d+BOOST);return advanced(a+':'+b+' = '+a*k+':?',b*k,[a,'ku',b,'se rovná',a*k,'ku kolika']);};
GEN.g2=function(d){var a=R(2,20)*10,p=R(1,9)*10;return advanced(p+' % z '+a,a*p/100,[p,'procent z čísla',a]);};
GEN.g3=function(d){var a=R(2,20),b=R(2,10+d+BOOST);return advanced('Jeden sešit stojí '+a+' Kč. Kolik Kč stojí '+b+' sešitů?',a*b,['Jeden sešit stojí',a,'korun. Kolik korun stojí',b,'sešitů?']);};
GEN.h1=function(d){var a=R(2,12+d+BOOST);return advanced('√'+a*a,a,['Druhá odmocnina z čísla',a*a]);};
GEN.h2=function(d){var k=R(1,3+d+BOOST);return advanced('Odvěsny mají '+3*k+' a '+4*k+' cm. Jak dlouhá je přepona v cm?',5*k,['Odvěsny mají',3*k,'a',4*k,'centimetrů. Jak dlouhá je přepona v centimetrech?']);};
GEN.h3=function(d){var x=R(-5-d,10+d),a=R(2,8),b=R(1,12);return advanced(a+'x + '+b+' = '+(a*x+b)+'. Urči x.',x,[a,'krát iks plus',b,'se rovná',(a*x+b),'Urči iks.']);};
GEN.i1=function(d){var a=R(2,8),b=R(-5,9),x=R(-5,10+d);return advanced('y = '+a+'x '+(b<0?'− '+(-b):'+ '+b)+', x = '+x+'. Urči y.',a*x+b,['ypsilon se rovná',a,'krát iks',b<0?'minus':'plus',Math.abs(b),'iks se rovná',x,'Urči ypsilon.']);};
GEN.i2=function(d){var x=R(1,12+d),y=R(1,12+d);return advanced('x + y = '+(x+y)+', x − y = '+(x-y)+'. Urči x.',x,['iks plus ypsilon se rovná',(x+y),'iks minus ypsilon se rovná',(x-y),'Urči iks.']);};
GEN.i3=function(d){var a=R(1,9);return advanced('V sáčku je '+a+' červených a '+(10-a)+' modrých kuliček. Pravděpodobnost červené v %?',a*10,['V sáčku je',a,'červených a',(10-a),'modrých kuliček. Jaká je pravděpodobnost červené v procentech?']);};
GEN.g4=function(d){var n=R(5,15+d),a=R(1,n-2),b=R(1,n-a);return advanced(a+'/'+n+' + '+b+'/'+n+' = ?/'+n,a+b,[a,'lomeno',n,'plus',b,'lomeno',n,'se rovná','doplň čitatel','lomeno',n]);};
GEN.g5=function(d){var a=R(2,8),b=R(2,5),h=R(2,8);return advanced(a+' pracovníků pracuje '+b*h+' hodin. Za kolik hodin práci zvládne '+a*b+' stejně výkonných pracovníků?',h,[a,'pracovníků pracuje',b*h,'hodin. Za kolik hodin práci zvládne',a*b,'stejně výkonných pracovníků?']);};
GEN.g6=function(d){var a=R(1,15),b=R(1,5);return advanced('Měřítko 1 : '+b*100000+'. Kolik km odpovídá '+a+' cm?',a*b,['Měřítko jedna ku',b*100000,'Kolik kilometrů odpovídá',a,'centimetrům?']);};
GEN.h4=function(d){var a=R(2,6),x=R(-5,8),b=R(1,9);return advanced(a+'x² + '+b+', x = '+x,a*x*x+b,[a,'krát iks na druhou plus',b,'pro iks rovno',x]);};
GEN.h5=function(d){var r=R(2,12);return advanced('Obsah kruhu s poloměrem '+r+' cm je ? × π cm².',r*r,['Obsah kruhu s poloměrem',r,'centimetrů je kolikrát pí centimetrů čtverečních?']);};
GEN.h6=function(d){var r=R(2,9),h=R(2,10);return advanced('Válec: r = '+r+' cm, výška '+h+' cm. Objem je ? × π cm³.',r*r*h,['Válec má poloměr',r,'centimetrů, výška',h,'centimetrů. Objem je kolikrát pí centimetrů krychlových?']);};
GEN.i4=function(d){var a=R(2,10),k=R(2,5);return advanced('Strana měří '+a+' cm. Zvětši ji v poměru '+k+':1. Nová délka v cm?',a*k,['Strana měří',a,'centimetrů. Zvětši ji v poměru',k,'ku jedné. Jaká je nová délka v centimetrech?']);};
GEN.i5=function(d){var a=R(2,9),h=3*R(1,8);return advanced('Jehlan: čtvercová podstava '+a+' cm, výška '+h+' cm. Objem v cm³?',a*a*h/3,['Jehlan: čtvercová podstava',a,'centimetrů, výška',h,'centimetrů. Jaký je objem v centimetrech krychlových?']);};
GEN.i6=function(d){var a=Array.from({length:5},function(){return R(1,30);});return advanced('Medián: '+a.join(', '),a.slice().sort(function(x,y){return x-y;})[2],['Medián'].concat(a));};
function numeric(t){return t.u>=0&&VSE[t.u].tr>=7&&t.o.every(function(o){return /^[-−]?\d+$/.test(o.h);});}
function keypad(){return "<div class='keypad'><output id='answer' aria-live='polite'></output><div class='keys'>"+['7','8','9','4','5','6','1','2','3','−','0','⌫'].map(function(k){return "<button data-a='key' data-key='"+k+"'>"+k+"</button>";}).join('')+"</div><button class='dal' data-a='submitnum'>Zkontrolovat</button><button class='tl' data-a='showchoices'>Zobrazit možnosti</button></div>";}
/* ---------- obrazovky ---------- */
var L=null,GB=null;
var OZD={1:['🦋','🌼','🐝','🌸'],2:['🍃','🍄','🐞','🌿'],3:['🎈','🪁','⭐','🧸'],4:['🫧','✨','🔮','🦄'],5:['✨','⭐','🌟','☄️'],6:['🌟','🪐','✨','🚀']},ozdT=0;
function ozdoby(){var tr=save.tr||1;if(!document.createElement||ozdT==tr)return;ozdT=tr;var el=document.getElementById('ozdoby');if(!el){el=document.createElement('div');el.id='ozdoby';document.body.appendChild(el);}var h='',e=OZD[tr]||OZD[6],i;for(i=0;i<12;i++)h+=`<span style='left:${R(2,96)}%;font-size:${R(22,40)}px;animation-duration:${R(14,30)}s;animation-delay:-${R(0,28)}s;--dx:${R(-60,60)}px;--r:${R(-40,40)}deg'>${pick(e)}</span>`;el.innerHTML=h;}
function ring(s){var h='<svg class="ring" viewBox="0 0 124 124">',k;for(k=0;k<5;k++){var a0=(-90+k*72+5)*Math.PI/180,a1=(-90+k*72+67)*Math.PI/180,r=56,x0=62+r*Math.cos(a0),y0=62+r*Math.sin(a0),x1=62+r*Math.cos(a1),y1=62+r*Math.sin(a1);h+='<path class="'+(k<s?'on':'')+'" d="M'+x0.toFixed(1)+','+y0.toFixed(1)+' A'+r+','+r+' 0 0,1 '+x1.toFixed(1)+','+y1.toFixed(1)+'"/>';}return h+'</svg>';}
function tema(){document.body.className='t'+(save.tr||1);ozdoby();}
function domu(){stopAudio();L=null;tema();if(!save.tr){return vyberTridy();}
var T=TRIDY[save.tr-1],tot=0;VSE.forEach(function(u){tot+=hv(u.id);});tot+=save.bonus||0;
var jednotky=VSE.filter(function(u){return u.tr==save.tr;}),ted=-1;for(var j=0;j<jednotky.length;j++){if((j==0||hv(jednotky[j-1].id)>=1)&&hv(jednotky[j].id)<5){ted=j;break;}}
var h=`<div class='hlava'>${medved('v','mini')}<div class='logo'>Matematikánek</div>${serie()?`<div class='body ser'>🔥 ${serie()}</div>`:''}<div class='body'>⭐ ${tot}</div><button class='ozub' data-a='kniha'>📚</button><button class='ozub' data-a='album'>🏆</button><button class='ozub' data-a='rodic'>⚙️</button></div><div class='tabs'>${TRIDY.map(function(t){return `<button class='tab${t.n==save.tr?' on':''}' data-a='tr' data-k='${t.n}'>${t.n}.</button>`;}).join('')}</div><button class='vyz${save.vd==dnes()?' hot':''}' data-a='${save.vd==dnes()?'zamek':'vyzva'}'>🎁 Denní výzva ${save.vd==dnes()?'✔':''}</button><div class='profilebar'>👤 ${esc(profiles.items[profiles.active].name)} <button data-a='adaptive'>🎯 Procvičit slabiny</button>${save.pending?"<button data-a='resume'>▶ Pokračovat</button>":''}</div><div class='mapa'><div class='sv'>${T.tema} · ${T.t}</div>`;
jednotky.forEach(function(u,i){var o=i==0||hv(jednotky[i-1].id)>=1,s=hv(u.id),off=Math.round(Math.sin(i*1.1)*70),gi=VSE.indexOf(u);
h+=`<div class='uzel' style='transform:translateX(${off}px)'>${i==ted?`<div class='stbub'>START</div>`:''}<button class='kruh${o?'':' zam'}${s>=5?' zlato':''}${i==ted?' ted':''}' style='background:${o?u.c:'#b0bec5'}' data-a='${o?'otevri':'zamek'}' data-k='${gi}'>${o?u.i+ring(s):'🔒'}</button><div class='nazev'>${u.n}</div><div class='hv'>${[0,1,2,3,4].map(function(k){return `<i class='sf${k<s?' on':''}'>★</i>`;}).join('')}</div></div>`;});
if(jednotky.some(function(u){return hv(u.id)>=1;}))h+=`<div class='uzel'><button class='kruh' style='background:#6c5ce7' data-a='mix'>🎲</button><div class='nazev'>Mix</div></div>`;
A.innerHTML=h+'</div>';A.scrollTop=0;}
function vyberTridy(){tema();A.innerHTML=`<div class='stred'>${medved('v','obr')}<div class='titul'>Do jaké třídy chodíš?</div><div class='mozn'>${[1,2,3,4,5,6,7,8,9].map(function(n){return `<button class='mz c${n%4}' data-a='tr' data-k='${n}'>${n}. třída</button>`;}).join('')}</div></div>`;hraj(['Do jaké třídy chodíš?']);}
function otevri(i){var u=VSE[i];ov(`<div>${u.i} ${u.n}</div><button class='tl' data-a='uceb' data-k='${i}'>📖 Učebnice</button><button class='dal' data-a='start' data-k='${i}'>▶ Cvičit</button><button class='tl' data-a='zustan'>Zpět</button>`);}
var TB=null,TVARY=['kruh','čtverec','obdélník','trojúhelník','pětiúhelník','šestiúhelník'];
function strany(i){var t=VSE[i].uc;return [{t:t[0]},{ex:1},{t:t[1]},{t:t[2]}];}
function odp(t){return t.o.filter(function(o){return o.ok;})[0].h;}
function exSay(t){var s=ex(t.s),a=odp(t).split('&nbsp;').join('').split('−').join('-');if(/^-?\d+$/.test(a)){s.push('Odpověď je');s=s.concat(ex([+a]));}else if(/^-?\d+,\d+$/.test(a)){s.push('Odpověď je');s=s.concat(ex([{d:a}]));}
else if(/^<span class='zl'>/.test(a)){var pair=a.match(/\d+/g);s.push('Odpověď je');s=s.concat(ex([+pair[0],'lomeno',+pair[1]]));}
else if(TVARY.indexOf(a)>=0){s.push('Odpověď je');s.push(a);}return s;}
function uceb(i,p){zavriOv();var u=VSE[i];save.v[u.id]=1;uloz();var pages=strany(i);p=p||0;if(!TB||TB.i!=i){BOOST=0;TB={i:i,ex:mk(GEN[u.id](0))};}TB.p=p;var pg=pages[p],last=p==pages.length-1;
var body=pg.ex?`<div class='ukaz'><div class='ukt'>Ukázka</div><div class='vizual'>${TB.ex.v||''}</div><div class='bubl ucbub'><span>${TB.ex.q}</span><button class='rep' data-a='slyst'>🔊</button></div><div class='ukodp'>✅ ${odp(TB.ex)}</div></div>`:`<div class='bubl ucbub'><span>${pg.t}</span><button class='rep' data-a='slyst'>🔊</button></div>`;
A.innerHTML=`<div class='stred'>${medved('v','vel')}<div class='titul'>${u.i} ${u.n}</div>${body}<div class='tecky'>${pages.map(function(x,k){return `<i class='${k==p?'on':''}'></i>`;}).join('')}</div><div class='tlr'>${p>0?`<button class='tl' data-a='tbp' data-k='${p-1}'>◀</button>`:''}${last?`<button class='dal' data-a='start' data-k='${i}'>▶ Cvičit</button>`:`<button class='dal' data-a='tbp' data-k='${p+1}'>Dál ▶</button>`}</div><button class='tl' data-a='domu'>Zavřít</button></div>`;
hraj(pg.ex?exSay(TB.ex):[pg.t]);}
function tbSay(){var pg=strany(TB.i)[TB.p];hraj(pg.ex?exSay(TB.ex):[pg.t],true);}
function kniha(){var h=`<div class='stred album'><div class='titul'>📚 Učebnice · ${TRIDY[save.tr-1].t}</div>`;VSE.forEach(function(u,gi){if(u.tr==save.tr)h+=`<button class='tl kn' data-a='uceb' data-k='${gi}'>${u.i} ${u.n}</button>`;});A.innerHTML=h+`<button class='tl' data-a='domu'>Zpět</button></div>`;}
function album(){var h=`<div class='stred album'><div class='titul'>🏆 Moje nálepky</div>`;TRIDY.forEach(function(t){var n=0;t.u.forEach(function(u){n+=hv(u[0]);});h+=`<div class='alrad'><div class='altit'>${t.t} ${n==t.u.length*5?'🥇':''}</div><div class='alnal'>${t.u.map(function(u){var s=hv(u[0]);return `<span class='nal${s?' on':''}'>${u[2]}<small>${'⭐'.repeat(s)}</small></span>`;}).join('')}</div></div>`;});A.innerHTML=h+`<button class='tl' data-a='domu'>Zpět</button></div>`;}
function dnes(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function vcera(){var d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function serie(){var s=save.st;if(!s)return 0;return (s.d==dnes()||s.d==vcera())?s.n:0;}
function zapisSerii(){var s=save.st||{d:'',n:0};if(s.d==dnes())return;s.n=(s.d==vcera())?s.n+1:1;s.d=dnes();save.st=s;uloz();}
function start(i){zavriOv();if(save.pending&&save.pending.i===i){L=save.pending;lekce();return;}var u=VSE[i];if(!save.v[u.id]){TB=null;uceb(i,0);return;}var d=Math.min(4,hv(u.id)),dd=Math.min(2,d),q=[],seen={},g=0;BOOST=Math.max(0,d-2);
while(q.length<10&&g++<300){var t=mk(GEN[u.id](dd));t.u=i;if(!seen[t.key]){seen[t.key]=1;q.push(t);}}
while(q.length<10){var t2=mk(GEN[u.id](dd));t2.u=i;q.push(t2);}
BOOST=0;
L={i:i,d:d,q:q,hot:0,n:q.length,mist:0,zam:false,t:null,p:0};lekce();}
function mix(vyz){var pool=VSE.filter(function(u){return (vyz||u.tr==save.tr)&&hv(u.id)>=1;});if(!pool.length){pool=VSE.filter(function(u){return u.tr==save.tr;}).slice(0,1);}
var q=[],seen={},g=0;while(q.length<10&&g++<300){var u=pick(pool),dm=Math.max(0,Math.min(4,hv(u.id)-1));BOOST=Math.max(0,dm-2);var t=mk(GEN[u.id](Math.min(2,dm)));t.u=VSE.indexOf(u);if(!seen[t.key]){seen[t.key]=1;q.push(t);}}
while(q.length<10){var u2=pick(pool),dm2=Math.max(0,Math.min(4,hv(u2.id)-1));BOOST=Math.max(0,dm2-2);var t2=mk(GEN[u2.id](Math.min(2,dm2)));t2.u=VSE.indexOf(u2);q.push(t2);}
BOOST=0;L={i:-1,mix:1,vyz:vyz?1:0,d:0,q:q,hot:0,n:q.length,mist:0,zam:false,t:null,p:0};lekce();}
function rec(force){hraj(ex(L.t.s),force);}
function lekce(){save.pending=L;uloz();var t=L.q[0];L.t=t;L.zam=false;L.p=0;
A.innerHTML=`<div class='lh'><button class='x' data-a='konec'>✕</button><div class='pruh'><div style='width:${Math.max(4,L.hot/L.n*100)}%'></div></div></div><div class='telo'><div class='ot'>${medved('v','vel')}<div class='bubl'><span>${t.q}</span><button class='rep' data-a='rec'>🔊</button></div></div><div class='vizual'>${t.v||''}</div> ${numeric(t)?keypad():''}<div class='mozn ${t.cls||''}' ${numeric(t)?"hidden style='display:none'":""}>${t.o.map(function(o,k){return `<button class='mz c${k%4}' data-a='vyber' data-k='${k}'>${o.h}</button>`;}).join('')}</div></div><div class='pata' id='pata'></div>`;
rec(false);}
function vyber(k){if(L.zam)return;L.zam=true;var t=L.t,ok=t.o[k].ok,b=A.querySelectorAll('.mz');
b[k].className+=ok?' dobre':' spatne';if(!ok){t.o.forEach(function(o,j){if(o.ok)b[j].className+=' dobre';});}
var p=document.getElementById('pata');p.className='pata '+(ok?'ok':'bad');L.q.shift();save.stats=save.stats||{};var sid=VSE[t.u].id,stat=save.stats[sid]||(save.stats[sid]={total:0,correct:0});stat.total++;if(ok)stat.correct++;
if(ok){L.hot++;ton(660,0.12);ton(880,0.2,0.12);var rc=b[k].getBoundingClientRect?b[k].getBoundingClientRect():null;konfety(30,rc?rc.left+rc.width/2:0,rc?rc.top+rc.height/2:0);var c=pick(CHVALA);p.innerHTML=`${medved('j','mala')}<span class='txt'>${c}</span><button class='dal' data-a='dal'>Pokračuj</button>`;hraj([c]);}
else{L.mist++;L.q.push(t);ton(220,0.3,0,'triangle');var nv=V('nevadi'),tip=(t.u>=0&&VSE[t.u])?VSE[t.u].uc[2]:'';p.innerHTML=`${medved('s','mala')}<span class='txt'>${nv}<small class='tip'>💡 ${tip}</small></span><button class='dal' data-a='dal'>Pokračuj</button>`;hraj(tip?[nv,tip]:[nv]);}save.pending=L.q.length?L:null;uloz();}
function dal(){save.pending=L.q.length?L:null;uloz();if(L.q.length==0)vysl();else lekce();}
function vysl(){save.pending=null;uloz();var pass=L.mist<=2,nova=false;
if(pass)zapisSerii();
var bon=false;if(pass&&L.vyz&&save.vd!=dnes()){save.vd=dnes();save.bonus=(save.bonus||0)+3;uloz();bon=true;}
if(!L.mix){var u=VSE[L.i];if(pass&&hv(u.id)<L.d+1){save.s[u.id]=L.d+1;uloz();nova=true;}}
var st=L.mist==0?3:L.mist==1?2:pass?1:0;
var ttl=V(pass?'hotovo':'skoro');
A.innerHTML=`<div class='stred'>${medved(pass?'j':'s','obr')}<div class='titul'>${ttl}</div><div class='hvezdy'>${[0,1,2].map(function(k){return `<span class='hz${k<st?' on':''}' style='animation-delay:${0.3+k*0.35}s'>⭐</span>`;}).join('')}</div>${nova?`<div>Nová úroveň: ${L.d+1} z 5</div>`:''}${bon?`<div>🎁 Bonus +3 ⭐</div>`:''}<button class='dal' data-a='domu'>Pokračuj</button></div>`;
ton(523,0.15);ton(659,0.15,0.15);ton(784,0.3,0.3);hraj([ttl]);if(pass)konfety(160);}
function ov(h){var e=document.getElementById('ov');if(e)e.remove();A.insertAdjacentHTML('beforeend',`<div class='ov' id='ov'><div class='okno'>${h}</div></div>`);}
function zavriOv(){var e=document.getElementById('ov');if(e){e.remove();return true;}return false;}
function rodic(){if(profiles.pin){var p=prompt('Rodičovský PIN');if(p===profiles.pin)nastaveni();return;}var a=R(3,9),b=R(6,9),o=numOpts(a*b,10,90,4);GB=o;
A.innerHTML=`<div class='stred'><div>Pro rodiče: kolik je ${a} × ${b}?</div><div class='mozn'>${o.map(function(x,k){return `<button class='mz c${k%4}' data-a='brana' data-k='${k}'>${x.h}</button>`;}).join('')}</div><button class='tl' data-a='domu'>Zpět</button></div>`;}
function nastaveni(){A.innerHTML=`<div class='stred'><div class='titul'>Nastavení</div><button class='tl' data-a='snd'>Zvuky: ${save.snd?'zapnuto':'vypnuto'}</button><button class='tl' data-a='say'>Čtení nahlas: ${save.say?'zapnuto':'vypnuto'}</button><button class='tl' data-a='profily'>Dětské profily</button><button class='tl' data-a='pin'>Nastavit PIN</button><button class='tl' data-a='backup'>Zálohovat všechny profily</button><button class='tl' data-a='restore'>Obnovit zálohu</button><button class='tl' data-a='stats'>Výsledky dítěte</button><button class='tl' data-a='reset'>Smazat postup</button><div style='font-size:18px'>Aplikace nemá reklamy, nákupy ani přístup k internetu.</div><button class='tl' data-a='domu'>Hotovo</button></div>`;}
A.addEventListener('click',function(e){
var o=e.target.closest('.o');
if(o&&L&&L.t&&L.t.tap&&!L.zam&&!o.getAttribute('data-n')){L.p++;o.setAttribute('data-n',L.p);o.insertAdjacentHTML('beforeend','<b>'+L.p+'</b>');ton(500+L.p*30,0.1);hraj(ex([L.p]));return;}
var b=e.target.closest('[data-a]');if(!b)return;
var a=b.getAttribute('data-a'),k=+b.getAttribute('data-k');
if(['start','uceb','tbp','kniha','konec','say','dal','rodic'].indexOf(a)>=0)stopAudio();
if(a=='start')start(k);
else if(a=='otevri')otevri(k);
else if(a=='uceb'){TB=null;uceb(k,0);}
else if(a=='tbp')uceb(TB.i,k);
else if(a=='kniha')kniha();
else if(a=='album')album();
else if(a=='resume'){if(save.pending&&save.pending.q.length){L=save.pending;lekce();}}
else if(a=='adaptive'){var pool=VSE.filter(function(u){return u.tr==save.tr&&(save.v[u.id]||hv(u.id));});if(!pool.length)pool=VSE.filter(function(u){return u.tr==save.tr;}).slice(0,1);pool.sort(function(a,b){function score(u){var t=save.stats&&save.stats[u.id];return t?t.correct/t.total:0.5;}return score(a)-score(b);});var q=[];for(var j=0;j<10;j++){var u=pool[j%Math.min(3,pool.length)],t=mk(GEN[u.id](Math.min(2,hv(u.id))));t.u=VSE.indexOf(u);q.push(t);}L={i:-1,mix:1,d:0,q:q,hot:0,n:q.length,mist:0,zam:false,t:null,p:0};lekce();}
else if(a=='mix')mix(0);
else if(a=='vyzva')mix(1);
else if(a=='slyst')tbSay();
else if(a=='tr'){save.tr=k;uloz();domu();}
else if(a=='zamek'){ton(200,0.2,0,'triangle');}
else if(a=='key'){var out=document.getElementById('answer'),key=b.getAttribute('data-key');if(!L.zam&&out){if(key==='⌫')out.textContent=out.textContent.slice(0,-1);else if(out.textContent.length<10&&(key!=='−'||!out.textContent))out.textContent+=key;}}
else if(a=='showchoices'){A.querySelector('.keypad').remove();var m=A.querySelector('.mozn');m.hidden=false;m.style.display='';}
else if(a=='submitnum'){var out=document.getElementById('answer'),raw=out.textContent.replace('−','-');if(!/^-?\d+$/.test(raw)||L.zam)return;var t=L.t,idx=t.o.findIndex(function(o){return Number(o.h.replace('−','-'))===Number(raw);});if(idx<0){idx=t.o.findIndex(function(o){return !o.ok;});t.o[idx].h=esc(raw);A.querySelectorAll('.mz')[idx].textContent=raw;}A.querySelector('.keypad').remove();var m=A.querySelector('.mozn');m.hidden=false;m.style.display='';vyber(idx);}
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
else if(a=='pin'){var p=prompt('Nový PIN (4–8 číslic)');if(/^\d{4,8}$/.test(p||'')){profiles.pin=p;uloz();}}
else if(a=='profily'){A.innerHTML="<div class='stred'><div class='titul'>Dětské profily</div>"+Object.keys(profiles.items).map(function(id){return "<button class='tl' data-a='profil' data-id='"+esc(id)+"'>"+esc(profiles.items[id].name)+"</button>";}).join('')+"<button class='tl' data-a='newprofile'>Nové dítě</button><button class='tl' data-a='domu'>Zpět</button></div>";}
else if(a=='profil'){uloz();profiles.active=b.getAttribute('data-id');save=profiles.items[profiles.active].data;uloz();domu();}
else if(a=='newprofile'){var name=prompt('Jméno dítěte');if(name&&name.trim()){uloz();var id=String(Date.now());profiles.items[id]={name:name.trim().slice(0,60),data:{s:{},v:{},snd:1,say:1}};profiles.active=id;save=profiles.items[id].data;uloz();domu();}}
else if(a=='backup'){uloz();var copy=JSON.parse(JSON.stringify(profiles));delete copy.pin;Object.keys(copy.items).forEach(function(id){delete copy.items[id].data.pending;});var json=JSON.stringify({format:'matematikanek',version:1,profiles:copy});if(window.NativeBackup)NativeBackup.exportData(json);else prompt('Zkopírujte zálohu',json);}
else if(a=='restore'){if(window.NativeBackup)NativeBackup.importData();else{var raw=prompt('Vložte zálohu');if(raw)window.restoreBackup(raw);}}
else if(a=='stats'){A.innerHTML="<div class='stred album'><div class='titul'>Výsledky</div>"+VSE.filter(function(u){return save.stats&&save.stats[u.id];}).map(function(u){var x=save.stats[u.id];return "<div>"+esc(u.n)+": "+Math.round(100*x.correct/x.total)+" % ("+x.total+")</div>";}).join('')+"<button class='tl' data-a='domu'>Zpět</button></div>";}
else if(a=='reset'){if(b.getAttribute('data-j')){save.s={};save.v={};delete save.st;delete save.vd;delete save.bonus;delete save.pending;delete save.stats;uloz();domu();}else{b.setAttribute('data-j','1');b.textContent='Opravdu? Klepni znovu';}}
});
function checkedProfiles(raw){
  var x=JSON.parse(raw),p=x.profiles;
  function check(condition){if(!condition)throw Error('Neplatná záloha');}
  function object(v){return v&&typeof v==='object'&&!Array.isArray(v);}
  function count(v){return Number.isSafeInteger(v)&&v>=0;}
  function day(v){return typeof v==='string'&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(v);}
  check(x.format==='matematikanek'&&x.version===1&&object(p)&&object(p.items));
  check(typeof p.active==='string'&&Object.prototype.hasOwnProperty.call(p.items,p.active));
  var result={active:p.active,items:{}};
  Object.keys(p.items).forEach(function(id){
    var child=p.items[id],d=child.data;
    check(/^\d{1,20}$/.test(id)&&typeof child.name==='string'&&child.name.trim()&&child.name.length<=60);
    check(object(d)&&object(d.s)&&object(d.v));
    var clean={s:{},v:{},stats:{},say:d.say===0?0:1,snd:d.snd===0?0:1};
    if(d.tr!=null){check(count(d.tr)&&d.tr>=1&&d.tr<=9);clean.tr=d.tr;}
    if(d.bonus!=null){check(count(d.bonus));clean.bonus=d.bonus;}
    if(d.vd){check(day(d.vd));clean.vd=d.vd;}
    if(d.st){check(day(d.st.d)&&count(d.st.n));clean.st={d:d.st.d,n:d.st.n};}
    if(d.stats!=null)check(object(d.stats));
    ['s','v','stats'].forEach(function(field){
      Object.keys(d[field]||{}).forEach(function(key){
        check(VSE.some(function(u){return u.id===key;}));
        var value=d[field][key];
        if(field==='stats'){
          check(object(value)&&count(value.total)&&value.total>0&&count(value.correct)&&value.correct<=value.total);
          clean.stats[key]={total:value.total,correct:value.correct};
        }else{
          check(count(value)&&value<=(field==='s'?5:1));
          clean[field][key]=value;
        }
      });
    });
    result.items[id]={name:child.name,data:clean};
  });
  return result;
}
window.restoreBackup=function(raw){
  var next;
  try{next=checkedProfiles(raw);}catch(e){alert('Neplatná záloha. Data nebyla obnovena.');return;}
  if(!confirm('Nahradit všechny místní profily zálohou? Rozpracovaná cvičení se nepřenášejí.'))return;
  next.pin=profiles.pin;
  try{localStorage.setItem('mmProfiles',JSON.stringify(next));}
  catch(e){alert('Zálohu nelze uložit. Původní profily zůstaly zachované.');return;}
  profiles=next;save=next.items[next.active].data;
  try{localStorage.setItem('mm2',JSON.stringify(save));}catch(e){}
  domu();
};
window.stopAudio=stopAudio;
window.zpet=function(){stopAudio();if(zavriOv())return true;if(L){ov(`Opravdu skončit?<button class='tl' data-a='zustan'>Zůstat</button><button class='tl' data-a='domu'>Skončit</button>`);return true;}
if(A.querySelector('.mapa')||A.querySelector('.mozn'))return A.querySelector('.mapa')?false:(domu(),true);domu();return true;};
window.__t={GEN:GEN,VSE:VSE,mk:mk,ex:ex,exSay:exSay,strany:strany,cur:function(){return L;},setB:function(b){BOOST=b;}};
domu();
})();

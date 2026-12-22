const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const el={getContext:()=>({}),addEventListener(){},innerHTML:'',scrollTop:0};
const context=vm.createContext({console,localStorage:{getItem:()=>null,setItem(){}},document:{getElementById:()=>el,body:{},addEventListener(){}},speechSynthesis:{cancel(){},speak(){}},SpeechSynthesisUtterance:function(){},window:null});
context.window=context;
for(const f of ['data.js','app.js'])vm.runInContext(fs.readFileSync('app/assets/js/'+f,'utf8'),context,{filename:f});
const t=context.__t;let count=0;
for(const u of t.VSE)for(let level=0;level<5;level++){t.setB(Math.max(0,level-2));for(let i=0;i<100;i++){const q=t.mk(t.GEN[u.id](Math.min(2,level)));const label=u.id+' level '+level+' '+q.key;assert(q.q&&q.key,label);assert(Array.isArray(q.o)&&q.o.length>=2,label);assert.equal(q.o.filter(o=>o.ok).length,1,label);assert(q.o.every(o=>typeof o.h==='string'&&!/NaN|undefined/.test(o.h)),label);count++;}}
console.log('Validated '+count+' generated questions across '+t.VSE.length+' topics');

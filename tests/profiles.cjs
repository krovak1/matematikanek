const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const store=new Map();
let click,exported,confirmed=true,full=false;
const el={getContext:()=>({}),addEventListener(name,fn){if(name==='click')click=fn;}};
const context=vm.createContext({
  localStorage:{getItem:k=>store.get(k),setItem(k,v){if(full)throw Error();store.set(k,v);}},
  document:{getElementById:()=>el,body:{},addEventListener(){}},
  NativeBackup:{exportData(raw){exported=raw;}},confirm:()=>confirmed,alert(){},window:null
});
context.window=context;
for(const f of ['data','krajina','app'])vm.runInContext(fs.readFileSync('app/assets/js/'+f+'.js','utf8'),context);
const restore=profiles=>context.restoreBackup(JSON.stringify({version:1,format:'matematikanek',profiles}));
const data={s:{a1:4},v:{a1:1},tr:1,stats:{a1:{total:8,correct:6}},st:{d:'2026-12-22',n:3}};
const input={active:'1',items:{'1':{name:'Ema',data},'2':{name:'Jan',data:{s:{},v:{},tr:7}}}};
restore(input);
const current=()=>store.get('mmProfiles');
const original=current();
assert.equal(JSON.parse(original).items['1'].data.stats.a1.correct,6);
assert.equal(JSON.parse(original).items['2'].data.tr,7);
for(const bad of [{tr:10},{s:{a1:6}},{stats:{a1:{total:1,correct:2}}},{bonus:'<img>'}]){
  const copy=structuredClone(input);
  Object.assign(copy.items['2'].data,bad);
  restore(copy);assert.equal(current(),original);
}
input.active='2';
confirmed=false;restore(input);assert.equal(current(),original);
confirmed=true;full=true;restore(input);assert.equal(current(),original);
full=false;restore(input);assert.equal(JSON.parse(current()).active,'2');
click({target:{closest:s=>s==='[data-a]'?{getAttribute:k=>k==='data-a'?'backup':null}:null}});
assert.deepEqual(JSON.parse(exported).profiles,JSON.parse(current()));
console.log('Profile transfer, cancellation, invalid files and storage failure OK');

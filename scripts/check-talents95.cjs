// 초수 특효 본능 5명: 0단계 불변, 다른 본능 유지, 구매·저장, 짝 초수 상대 피해.
const assert=require('assert/strict'),make=require('./full-harness.cjs');
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,read:()=>localStorage.getItem(TALENT81_KEY),ids:TALENTS95_IDS,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,lands:statusLands,names:UNIT_NAMES};`;
const pair={lightcream:'wilddoge',hotpink:'duckjaw',indigo:'owlhazuku',cobalt:'scissorrex',cream:'ragingory'},ids=Object.keys(pair);
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-95.js'),extraSetup:X.replace('TALENTS95_IDS','[]')}),o=globalThis.__t;old.setProfile({level:30,trueForms:ids});
const base=Object.fromEntries(ids.map(id=>[id,JSON.stringify(o.u(id))])),spec=Object.fromEntries(ids.map(id=>[id,JSON.stringify(o.S[id])]));
const e=make({extraSetup:X}),h=globalThis.__t;assert.deepEqual([...h.ids],ids);
e.setProfile({level:30});h.xp(1e6);for(const id of ids)assert(!h.buy(id,'behemoth'),'3진 전 구매 불가 '+id);
e.setProfile({level:30,trueForms:ids});e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(.99);
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()});
for(const id of ids){
 const {behemoth,...rest}=h.S[id];assert.equal(JSON.stringify(rest),spec[id]);assert.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
 const foe=pair[id],hit=s=>{const v=unit(foe,false,50,e.units[foe]),u=unit(id,true,55,s);g.units=[v,u];e.damage(v,1000,u);return 1e9-v.hp;},take=s=>{const v=unit(foe,false,50,e.units[foe]),u=unit(id,true,55,s);g.units=[v,u];e.damage(u,1000,v);return 1e9-u.hp;},s0=h.u(id),a=hit(s0),b=take(s0);
 h.xp(250000);assert(h.buy(id,'behemoth'));assert(!h.buy(id,'behemoth'),'1단계까지');assert.equal(JSON.parse(h.read())[id].behemoth,1);
 const s1=h.u(id);assert(s1.behemothSlayer);assert(Math.abs(hit(s1)/a-2.5)<1e-9,id);assert(Math.abs(take(s1)/b-.6)<1e-6,id);
 assert(h.lands({stats:s1},{type:foe}),'상태 효과 대상 '+id);console.log(h.names[id],'→',h.names[foe],a,'→',hit(s1));
}
console.log('통과');process.exit(0);

// 10.0 본능 3명: 0단계 불변, 구매·상한·저장, 수치, 실제 피해·정지 대상.
const assert=require('assert/strict'),make=require('./full-harness.cjs'),ids=['peach','darklilac','salmon'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:v=>Math.random=()=>v,names:UNIT_NAMES,badges:codexTraitBadges,ready:typeof trueFormAssetReady==='function'?trueFormAssetReady:()=>true,surge:launchSurge,surges:updateSurges};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-100.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ids)delete rest[id];assert.equal(JSON.stringify(rest),spec,'기존 본능 그대로');}
e.setProfile({level:30});h.xp(1e7);for(const id of ids)for(const k in h.S[id])assert(!h.buy(id,k),'3진 전 구매 불가 '+id);
e.setProfile({level:30,trueForms:ids});for(const id in base)assert.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};
for(const id of ids){A[id]=h.u(id);assert(A[id].trueForm);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)assert(h.buy(id,k),id+k);assert.equal(h.getXp(),1e8-max*1e5);assert(!h.buy(id,k));assert.equal(JSON.parse(h.read())[id][k],max);}
 B[id]=h.u(id);const p=s=>['hp','atk','cooldown','cost','freezeChance'].map(k=>s[k]).join(' ');console.log(h.names[id],p(A[id]),'→',p(B[id]),'|',h.badges(B[id]).join(' / '));}
const near=(a,b)=>assert(Math.abs(a-b)<.011,a+' '+b);
assert.equal(B.peach.hp,Math.round(A.peach.hp*1.2));near(B.peach.cooldown,A.peach.cooldown*.8);assert(B.peach.surgeImmune&&!A.peach.surgeImmune);assert.equal(B.peach.atk,A.peach.atk);
assert.equal(B.darklilac.atk,Math.round(A.darklilac.atk*1.2));near(B.darklilac.cooldown,A.darklilac.cooldown*.7);assert.equal(B.darklilac.cost,Math.round(A.darklilac.cost*.8));assert(B.darklilac.waveImmune&&!A.darklilac.waveImmune);
assert.equal(B.salmon.hp,Math.round(A.salmon.hp*1.2));assert.equal(B.salmon.atk,Math.round(A.salmon.atk*1.2));near(B.salmon.freezeChance,A.salmon.freezeChance+.2);assert(B.salmon.surgeImmune&&!A.salmon.surgeImmune);
// 본능을 다 사도 2진에는 붙지 않는다
old.setProfile({level:30});e.setProfile({level:30});for(const id of ids)assert.equal(JSON.stringify(h.u(id)),JSON.stringify(o.u(id)),'2진 그대로 '+id);
e.setProfile({level:30,trueForms:ids});
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(.99);
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()});
const take=(foe,s)=>{const v=unit(foe,false,50,e.units[foe]),u=unit('peach',true,55,s);g.units=[v,u];e.damage(u,100000,v);return 1e9-u.hp;};
for(const f of ['akkuma','mamon']){const r=take(f,B.peach)/take(f,A.peach);assert(r<.3,f+r);console.log('피치가',h.names[f],'에게 받는 피해',r.toFixed(3)+'배');}
assert.equal(take('nimoy',B.peach),take('nimoy',A.peach));
make({savedStorage:{[h.key]:JSON.stringify({salmon:{freeze:7,surge:1,health:99},peach:{aku:'x'}})},extraSetup:X});assert.deepEqual({...globalThis.__t.t.salmon},{surge:1,freeze:7,health:10,attack:0});assert.equal(globalThis.__t.t.peach.aku,0);
console.log('통과');process.exit(0);

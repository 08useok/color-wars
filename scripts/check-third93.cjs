// 9.3 체리·셀라 3진: 밀치기·공격력 다운 무효, 체리 크리티컬, 2진 불변 검사.
const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__t={u:unitStats,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,resolve:resolveAttack,b:codexTraitBadges};`}),h=globalThis.__t,ids=['cherry','celadon'],st={};
for(const f of [2,3]){e.setProfile({level:30,forms:f===2?{cherry:2,celadon:2}:{},trueForms:f===3?ids:[],maxIncome:true});for(const id of ids)st[id+f]=h.u(id);}
for(const id of ids){const s=st[id+3],o=st[id+2];assert(s.trueForm&&!o.trueForm);assert(s.knockbackImmune&&s.immune.weaken);assert(!o.knockbackImmune&&!o.immune?.weaken);console.log(id,s.hp,s.atk,s.cost,h.b(s).join(' / '));}
assert.equal(st.cherry3.critChance,.2);assert(!st.cherry2.critChance&&!st.celadon3.critChance);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,stats)=>({type,ally,x,stats,hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()});
for(const id of ids)for(const f of [2,3]){const a=unit(id,true,60,{...st[id+f],knockbacks:1}),v=unit('gory',false,58,{...e.units.gory,blowChance:1,atkDownChance:1,atkDownPct:.5,atkDownDuration:3});g.units=[a,v];h.random(.01);h.resolve(v,a);const blown=a.kbTime>0,weak=(a.atkDownUntil||a.weakUntil||a.weakenUntil||0)>1;console.log(id+f,'밀림',blown,'공다',weak);assert.equal(blown,f===2);assert.equal(weak,f===2);}
const hit=(r,t)=>{const a=unit('cherry',true,60,st.cherry3),v=unit(t,false,57,{...e.units[t],knockbacks:1});g.units=[a,v];h.random(r);h.resolve(a,v);return 1e9-v.hp;};
assert.equal(hit(.1,'gory'),2*hit(.5,'gory'));assert.equal(hit(.5,'metalseal'),1);assert.equal(hit(.1,'metalseal'),2*st.cherry3.atk);
// 시작 중 다른 3진 지급이 저장을 덮어써도 늦게 등록된 동료의 3진이 남아야 한다.
for(const list of [['cherry','celadon','carmine','iron'],['celadon']]){
 make({savedStorage:{'red-battle-trueform-v1':JSON.stringify(list),'red-battle-cleared-v1':JSON.stringify(Array.from({length:e.stageList.length},(_,i)=>i))},extraSetup:`globalThis.__s={t:trueForms,saved:localStorage.getItem('red-battle-trueform-v1')};`});
 for(const id of list)assert(globalThis.__s.t.includes(id)&&(globalThis.__s.saved||'').includes(id),id+' 3진 저장 유지');
}
console.log('통과');process.exit(0);

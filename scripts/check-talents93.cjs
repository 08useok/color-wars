// 9.3 본능(애쉬·라이트 크림·베르디그리): 0단계 불변, 최대 단계 수치, 실제 피해 판정.
const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,el:()=>document.createElement('div'),resolve:resolveAttack,random:v=>Math.random=()=>v};`}),h=globalThis.__t,ids=['ash','lightcream','verdigris'];
const get=(id,max)=>{for(const k of Object.keys(h.S[id]))h.t[id][k]=max?h.S[id][k][0]:0;return h.u(id);};
e.setProfile({level:30,trueForms:ids,maxIncome:true});const a={},b={};for(const id of ids){a[id]=get(id,false);b[id]=get(id,true);assert(a[id].trueForm);}
assert.deepEqual(Object.keys(h.S.ash),['health','freeze','alien']);assert.deepEqual(Object.keys(h.S.verdigris),['attack','surge','blow']);
assert.equal(b.ash.hp,Math.round(a.ash.hp*1.4));assert.equal(b.ash.cost,a.ash.cost);assert.deepEqual([...a.ash.resistVs],['zombie']);assert.deepEqual([...b.ash.resistVs],['zombie','alien']);assert(Math.abs(b.ash.freezeDurationResist-.7)<1e-9);
assert.equal(b.verdigris.atk,Math.round(a.verdigris.atk*1.2));assert.equal(b.verdigris.windup,a.verdigris.windup);assert.deepEqual([...b.verdigris.hits].map(x=>x.at),[...a.verdigris.hits].map(x=>x.at));assert(b.verdigris.surgeImmune&&!a.verdigris.surgeImmune);assert(Math.abs(b.verdigris.hits[2].abilities.blowChance-a.verdigris.hits[2].abilities.blowChance-.3)<1e-9);
assert(Math.abs(b.lightcream.critChance-a.lightcream.critChance-.2)<1e-9);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(.99);
const unit=(type,ally,x,stats)=>({type,ally,x,stats:{...stats,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()});
const taken=(s,t)=>{const u=unit('ash',true,60,s),v=unit(t,false,58,e.units[t]);g.units=[u,v];e.damage(u,10000,v);return 1e9-u.hp;};
assert.equal(taken(a.ash,'nimoy'),10000);assert(taken(b.ash,'nimoy')<=2500);assert.equal(taken(b.ash,'gory'),10000);
console.log('통과: 애쉬 체력',a.ash.hp,'→',b.ash.hp,'· 베르디그리 공격력',a.verdigris.atk,'→',b.verdigris.atk);process.exit(0);

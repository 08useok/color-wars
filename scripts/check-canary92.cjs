const assert=require('node:assert/strict'),id='canary';
const e=require('./full-harness.cjs')({extraSetup:`
 globalThis.checkCanary=()=>{
 const id='canary';selectedStage=CHAPTER1_LEN;
 for(const kind of ['fruit','seed'])for(const c of Object.keys(catfruit[kind]))catfruit[kind][c]=99;
 catfruit.epic=99;training.xp=1e7;
 const before=unitStats(id),paid=evolveTrueForm(id),third=unitStats(id);
 const forms=[1,2,3].map(f=>{setForm(id,f);const s=unitStats(id);return s.trueForm?3:s.evolved?2:1});
 deck=[id];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
 addUnit(id);addUnit('mrangel',false,1000);addUnit('mrangel',false,1000);addUnit('mrangel',false,1000);
 addUnit('bore',false,1000);
 const [u,a,b,c,d]=game.units;u.x=60;a.x=56;b.x=44;c.x=42;d.x=52;
 for(const v of game.units){v.emerging=false;v.max=v.hp=1e8;}
 if(u.stats.freezeChance!==1)throw Error("Expected guaranteed freeze");
 fire(u,a);
 return {freeze:[a,b,c,d].map(v=>v.freezeUntil||0),paid,forms,before,third,hits:[a,b,c].map(v=>v.hp<v.max),ready:trueFormAssetReady(id),xp:training.xp};
 };`});
e.setProfile({level:30});const r=checkCanary();console.log(r);
assert(r.ready&&r.paid&&r.xp<1e7);assert.deepEqual(r.forms,[1,2,3]);assert.deepEqual(r.hits,[true,true,false]);
assert.equal(r.third.cost,r.before.cost);assert.equal(r.third.cooldown,r.before.cooldown);
for(const k of ['hp','atk'])assert.equal(r.third[k],Math.round(r.before[k]*1.5));
assert.equal(Math.round(r.before.freezeChance*100),45);assert.equal(r.third.freezeChance,1);assert.equal(r.third.freezeDuration,r.before.freezeDuration+1);
assert.equal(Math.round((r.third.range-r.before.range)/.034),100);
assert(r.freeze[0]>=3&&r.freeze[1]>=3&&!r.freeze[2]&&!r.freeze[3]);
console.log('PASS');

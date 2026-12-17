const assert=require('node:assert/strict'),id='dandelion';
const e=require('./full-harness.cjs')({extraSetup:`
 globalThis.checkDandelion=()=>{
 const id='dandelion';selectedStage=CHAPTER1_LEN;
 for(const kind of ['fruit','seed'])for(const c of Object.keys(catfruit[kind]))catfruit[kind][c]=99;
 catfruit.epic=99;training.xp=1e7;
 const before=unitStats(id),paid=evolveTrueForm(id),third=unitStats(id);
 const forms=[1,2,3].map(f=>{setForm(id,f);const s=unitStats(id);return s.trueForm?3:s.evolved?2:1});
 deck=[id];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
 addUnit(id);addUnit('gorydark',false,1000);addUnit('gorydark',false,1000);addUnit('gorydark',false,1000);
 const [u,a,b,c]=game.units;u.x=60;a.x=56;b.x=48;c.x=40;for(const v of game.units)v.emerging=false;
 fire(u,a);
 return {paid,forms,before,third,hits:[a,b,c].map(v=>v.hp<v.max),ready:trueFormAssetReady(id),xp:training.xp};
 };`});
e.setProfile({level:30});const r=checkDandelion();console.log(r);
assert(r.ready&&r.paid&&r.xp<1e7);assert.deepEqual(r.forms,[1,2,3]);assert.deepEqual(r.hits,[true,true,false]);
assert.equal(r.before.cost,340);assert.equal(r.third.cost,270);assert.equal(r.third.cooldown,6);
for(const k of ['hp','atk'])assert.equal(r.third[k],Math.round(r.before[k]*1.5));
assert.equal(r.third.slowChance,r.before.slowChance);

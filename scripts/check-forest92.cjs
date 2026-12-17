const assert=require('node:assert/strict'),id='forest';
const e=require('./full-harness.cjs')({extraSetup:`
 globalThis.testForestHit=(enemy,form)=>{
 const id='forest';setForm(id,form);deck=[id];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
 addUnit(id);addUnit(enemy,false,1000);
 const [u,v]=game.units;u.x=60;v.x=56;u.emerging=v.emerging=false;v.max=v.hp=1e8;
 if(form===3)u.stats.blowChance=1;
 fire(u,v);const pushed=v.kbTime>0;
 v.stats={...data.units[enemy],curseChance:1,curseDuration:3};
 damage(u,100,v);return [pushed,u.cursedUntil>game.elapsed];
};
globalThis.checkForest=()=>{
 const id='forest';selectedStage=CHAPTER1_LEN;
 for(const kind of ['fruit','seed'])for(const c of Object.keys(catfruit[kind]))catfruit[kind][c]=99;
 catfruit.epic=99;training.xp=1e7;
 const before=unitStats(id),paid=evolveTrueForm(id),third=unitStats(id);
 const forms=[1,2,3].map(f=>{setForm(id,f);const s=unitStats(id);return s.trueForm?3:s.evolved?2:1});
 deck=[id];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
 addUnit(id);addUnit('gorydark',false,1000);addUnit('gorydark',false,1000);addUnit('gorydark',false,1000);
 const [u,a,b,c]=game.units;u.x=60;a.x=56;b.x=55.5;c.x=40;for(const v of game.units)v.emerging=false;
 fire(u,a);
 return {paid,forms,before,third,hits:[a,b,c].map(v=>v.hp<v.max),ready:trueFormAssetReady(id),xp:training.xp};
 };`});
e.setProfile({level:30});const r=checkForest();console.log(r);
assert(r.ready&&r.paid&&r.xp<1e7);assert.deepEqual(r.forms,[1,2,3]);assert.deepEqual(r.hits,[true,false,false]);
assert.equal(r.before.cost,r.third.cost);assert.equal(r.third.cooldown,27);
for(const k of ['hp','atk'])assert.equal(r.third[k],Math.round(r.before[k]*1.5));
assert.equal(r.third.blowChance,.5);assert(r.third.immune.curse);
assert.deepEqual(r.third.strongVs,['angel','ancient']);
assert.deepEqual(r.third.blowVs,['angel','ancient']);

assert.deepEqual(testForestHit('ancientdog',2),[false,true]);
for(const enemy of ['ancientdog','mrangel','bore'])assert.deepEqual(testForestHit(enemy,3),[enemy!=='bore',false],enemy);
console.log('PASS');

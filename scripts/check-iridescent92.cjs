const assert=require('node:assert/strict');
const e=require('./full-harness.cjs')({extraSetup:`
globalThis.hit92=(enemy)=>{
 selectedStage=TIER_ARENA_GROUPS.find(g=>g.id==='traitless').index;
 deck=['iridescent'];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
 addUnit('iridescent');addUnit(enemy,false,1000);
 const [u,v]=game.units;u.x=60;v.x=55;u.emerging=v.emerging=false;

 fire(u,v);return [v.atkDownMult,v.atkDownUntil];
};
globalThis.types92=TIER_ARENA_GROUPS.at(-1).types.map(id=>traitsOf(data.units[id]));
`});
assert.deepEqual(types92,[[],[],[]]);
assert.equal(e.gradeOf('iridescent'),'uber');
for(const form of [1,2]){
 e.setProfile({level:30,forms:{iridescent:form}});
 const s=e.unitStats('iridescent');assert.equal(!!s.evolved,form===2);assert.equal(s.atkDownChance,1);
 for(const id of ['kory','gorydark','bore']){
  const [mult,time]=hit92(id);
  if(id==='bore')assert(!time);else {assert.equal(mult,.5);assert(time>=3.5)}
 }
}
console.log('PASS iridescent Uber, both forms, traitless and black weaken, no red weaken');

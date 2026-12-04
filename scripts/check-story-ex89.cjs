const assert=require('assert/strict'),fs=require('fs'),Module=require('module');
const file=require.resolve('./full-harness.cjs'),m=new Module(file,module);m.filename=file;m.paths=module.paths;
m._compile(fs.readFileSync(file,'utf8').replace("const DEFAULT_ADDONS=[","const DEFAULT_ADDONS=['gacha.js',").replace("+(i===0?PRELUDE:'')","+(i===0?'':'')"),file);
const make=m.exports;
const e=make({fresh:true,extraSetup:`globalThis.__story89={cleared,trueForms,catfruit,atlases:NEW_ATLASES,open:trueFormOpen,ready:trueFormAssetReady,cost:trueFormCost,can:canTrueForm,recover:recoverStoryEx89,owns:gachaOwns,owned:gacha.owned,lands:statusLands,rules:LEGEND_EX88_REWARDS,stages:[CHAPTER1_LEN*3-1,FUTURE2_END-1,FUTURE3_END-1]};`}),h=globalThis.__story89;
assert(!h.rules.some(r=>r.id==='selenite'));
h.cleared.push(h.stages[0]);h.recover();assert(h.owns('selenite'));
const owned=h.owned.length;h.recover();assert.equal(h.owned.length,owned);
for(const id of ['cream','hotpink']){assert(h.open(id));assert(h.cost(id).xp>0);}
for(const id of ['onyx','selenite']){assert(!h.open(id));assert(h.ready(id));assert(!h.can(id));assert.equal(h.cost(id).xp,0);}
h.cleared.push(h.stages[1]);assert(h.open('onyx'));assert(!h.open('selenite'));
h.cleared.push(h.stages[2]);assert(h.open('selenite'));
// Dedicated third-form art is required; never publish recycled second-form art.
for(const id of ['onyx','selenite']){
 e.training.levels[id]=30;
 const old=e.unitStats(id,30,2);
 assert.notEqual(h.atlases[id].true.sheet,h.atlases[id].evolved.sheet);
 const atlas=h.atlases[id].true;delete h.atlases[id].true;assert(!h.ready(id));assert(!h.can(id));h.atlases[id].true=atlas;
 assert.equal(atlas.walk.length,6);assert.equal(atlas.idle.length,4);assert.equal(atlas.attack.length,8);assert.equal(atlas.hurt.length,2);
 h.trueForms.push(id);
 const s=e.unitStats(id,30,2);
 assert(s.trueForm,id);assert.equal(s.hp,old.hp);assert.equal(s.atk,old.atk);
 assert.equal(s.speed,old.speed*1.2);assert.equal(s.range,id==='onyx'?250*.034:Math.max(10,Math.round(old.range/.034*.8/10)*10)*.034);
 if(id==='onyx'){assert.equal(s.backRange,100*.034);assert.equal(s.zoneMax,250*.034);assert.equal(s.attackClass,'전방위');assert(s.area);assert(!s.blindSpot);}
 assert.equal(s.hits.length,3);assert.equal(s.hits.reduce((n,x)=>n+x.share,0),1);
 assert.equal(s.freezeChance,.3);assert.equal(s.freezeDuration,2);
 for(const [enemy,d]of Object.entries(e.units))if(!['onyx','selenite'].includes(enemy)){
  assert.equal(h.lands({stats:s},{type:enemy}),!(d.traits||[d.trait]).includes('metal'),enemy);
 }
}
console.log('PASS: world reward recovery, future 2/3 unlocks, paid Cream/Hot Pink, missing-asset lock, no HP/ATK bonus, range/speed, three split hits, metal exclusion');

const fs=require('fs'),assert=require('node:assert/strict'),path=require('path'),Module=require('module');
// Keep the real finish wrappers: the usual simulation stub cannot test save safety.
const filename=require.resolve('./full-harness.cjs'),code=fs.readFileSync(filename,'utf8').replace(' finish=win=>{game.ended=true;game.running=false;game.won=win;};',' // real finish retained for arena persistence test');
const m=new Module(filename,module);m.filename=filename;m.paths=module.paths;m._compile(code,filename);
const e=m.exports({extraSetup:`const arenaWrites=[];const beforeSet=localStorage.setItem;localStorage.setItem=(k,v)=>{arenaWrites.push(k);beforeSet(k,v);};globalThis.__arena={groups:TIER_ARENA_GROUPS,select:i=>{selectedStage=i;},finish,reset,incomeRate,walletMax,alienMagnification,resolved:tierArenaResolved,writes:arenaWrites,progress:()=>({cleared:[...cleared],xp:training.xp,tickets:speedTickets}),base:data.bases};`}),h=globalThis.__arena;delete globalThis.__arena;
assert.equal(h.groups.length,10);const snapshot=h.progress();
for(const g of h.groups){h.select(g.index);h.reset();assert.equal(e.getGame().level,7);assert.equal(e.getGame().money,3000);assert.equal(h.incomeRate(),300);assert.equal(h.walletMax(),18000);assert.equal(h.alienMagnification(),1);h.base.enemy.hp=0;assert.equal(h.base.enemy.hp,1,'no castle rush');h.finish(true);assert.deepEqual(h.progress(),snapshot);assert.equal(h.writes.length,0,'no account saves from arena clear');}
h.select(h.groups.find(g=>g.id==='zombie').index);h.reset();const game=e.getGame();for(const r of game.spawnRules)r.spawned=r.count;game.tierArenaEnemies=[{hp:1,burrowing:true}];assert(!h.resolved());game.tierArenaEnemies=[{hp:0,reviveAt:10}];assert(!h.resolved());game.tierArenaEnemies=[{hp:0}];assert(h.resolved());
const make=require('./full-harness.cjs'),addons=make.DEFAULT_ADDONS.filter(f=>!['enemies-93-atlases.js','enemies-93.js','true-legend92.js','true-legend93.js','enemies-95-atlases.js','enemies-95.js','third-forms-95.js','talents-95.js','behemoth-stages-95.js','enemies-100-atlases.js','enemies-100.js','aku-stages-100.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js','enemies-103b-atlases.js','enemies-103b.js','advents-103.js'].includes(f));
const beforeDream=make({addons:addons.filter(f=>f!=='dream-readvent-92.js')});
const beforeTraitless=make({addons:addons.filter(f=>!['dream-readvent-92.js','tier-traitless-92.js'].includes(f))});
const withDream=make({addons});
for(const [current,previous,added] of [[withDream,beforeDream,2],[beforeDream,beforeTraitless,1]]){
 assert.equal(current.stageList.length,previous.stageList.length+added);
 for(let i=0;i<previous.stageList.length;i++){
  assert.deepEqual(current.stageList[i],previous.stageList[i]);
  assert.deepEqual(current.spawnList[i],previous.spawnList[i]);
 }
 assert.deepEqual(current.units,previous.units);
}
console.log('PASS 10 arenas, fixed economy, no rewards/progress/writes, castle gate, burrow/revive gate, all old enemies/maps preserved');process.exit(0);

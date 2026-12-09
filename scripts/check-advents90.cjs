const assert=require('assert/strict'),fs=require('fs'),make=require('./full-harness.cjs');
const added=['advents90.js','advents90-data.js','assets/advents90-allies/atlas.js','assets/advents90-enemies/atlas.js'];
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>!added.includes(f))});
const e=make({extraSetup:`globalThis.__advent90={resolve:resolveAttack,attack,valid:targetValid,el:()=>document.createElement('div'),events:ADVENT90_EVENTS,atlases:ADVENT90_ALLY_ATLASES,open:cycloneStageOpen,future:FUTURE_END-1};`}),h=globalThis.__advent90;
assert.equal(e.roster.length,old.roster.length+2);assert.equal(e.stageList.length,old.stageList.length+2);
for(const id of old.roster)for(const f of [1,2])assert.deepEqual(e.unitStats(id,30,f),old.unitStats(id,30,f),id+' unchanged');
for(const [id,hp,atk]of [['batamber',[11730,15130],[4930,6630]],['stonebrown',[51000,68000],[6800,8500]]])for(const f of [1,2]){const s=e.unitStats(id,30,f);assert.equal(s.hp,hp[f-1]);assert.equal(s.atk,atk[f-1]);assert(s.cooldown>=2);}
assert.equal(e.units.batamber.cost,1200);assert.equal(e.units.stonebrown.cost,720);
assert.equal(e.unitStats('batamber',30,1).barrierBreak,0);assert.equal(e.unitStats('batamber',30,2).barrierBreak,.35);
assert.equal(e.unitStats('batamber').zoneMin,425*.034);assert.equal(e.unitStats('batamber').zoneMax,550*.034);
e.setCleared([]);for(const ev of h.events)assert(!h.open(ev));e.setCleared([h.future]);for(const ev of h.events){assert(h.open(ev));assert.equal(ev.max,15);assert(e.stageList[ev.index].noContinue);assert(e.spawnList[ev.index].length>0);}
const game=e.getGame();game.elapsed=10;game.ended=false;game.defeated=[];
function unit(type,ally,s,x){return {type,ally,stats:{...s},x,hp:s.hp,max:s.hp,kb:0,kbTime:0,hurtTime:0,attackTime:0,atkCd:0,el:h.el(),atkDownUntil:0,slowUntil:0,freezeUntil:0};}
let u=unit('batamber',true,e.unitStats('batamber',30,2),70),front=unit('dog',false,{hp:1e8,atk:1,knockbacks:1},70-270*.034),rear=unit('dog',false,{hp:1e8,atk:1,knockbacks:1},70-500*.034);
game.units=[u,front,rear];assert.equal(h.valid(u),front);h.attack(u,front);assert(u.pendingAttack);h.resolve(u,front);assert.equal(front.hp,1e8);assert(rear.hp<1e8);
u=unit('stonebrown',true,e.unitStats('stonebrown',30,2),70);h.attack(u,front);assert.equal(u.stats.speed,0);assert(u.advent90Stopped);assert(e.unitStats('stonebrown',30,2).speed>0);
assert(u.stats.waveImmune&&u.stats.knockbackImmune);for(const k of ['freeze','slow','weaken','warp'])assert(u.stats.immune[k]);
for(const [key,a]of Object.entries(h.atlases)){assert(fs.existsSync(a.sheet));for(const [mode,n]of Object.entries({walk:5,idle:5,attack:5,hurt:2})){assert.equal(a[mode].length,n);for(const [x,y,w,hh]of a[mode]){assert(x>=0&&y>=0&&w>0&&hh>0);assert(x+w<=a.sheetSize[0]&&y+hh<=a.sheetSize[1],key+mode);}}}
assert.equal(e.units.queenbee.hp,1555555);assert.equal(e.units.daboo.hp,3000000);assert.equal(e.units.daboo.reviveDelay,20);
for(const ev of h.events){e.setCleared(e.stageList.map((_,i)=>i));const r=e.simulate(ev.index,1,['red','yellow','batamber','stonebrown'],123,12,'smart2');assert(r.frames>=360&&r.frames<=361);}
console.log('PASS: unchanged existing forms; source stats; unlock gates; actual long-distance hit; stone stop; 68 registered poses; two-stage 12s smoke');
process.exit(0);

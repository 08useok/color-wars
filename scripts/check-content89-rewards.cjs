const fs=require('fs'),assert=require('assert/strict'),Module=require('module');
const file=require.resolve('./full-harness.cjs'),m=new Module(file,module);m.filename=file;m.paths=module.paths;
const src=fs.readFileSync(file,'utf8').replace("const DEFAULT_ADDONS=[","const DEFAULT_ADDONS=['gacha.js',").replace("+(i===0?PRELUDE:'')","+(i===0?'':'')").replace("'legend-ex-rewards-88.js',","'progression.js','legend-ex-rewards-88.js',").replace("'assets/allies89-motion/atlas.js',","'series-gacha.js','assets/allies89-motion/atlas.js',");
m._compile(src,file);const make=m.exports;
function load(savedStorage={}){make({fresh:true,savedStorage,extraSetup:`globalThis.__reward89={owned:()=>[...gacha.owned],plus:()=>({...progression.plus}),pools:SERIES_MEMBERS,sr:GACHA_SR,uber:GACHA_UBER,open:delivery89Open,event:HANNYA89_EVENT,adventOpen:()=>cycloneStageOpen(HANNYA89_EVENT),delivery:DELIVERY89,clears:()=>[...delivery89Clears],storage:localStorage,unlocked:allyUnlocked,xp:()=>training.xp,prereq:()=>cleared.push(FUTURE_END-1),win:(i,win=true,r=0)=>{selectedStage=i;game.ended=false;Math.random=()=>r;harnessRuntimeFinish(win);}};`});return globalThis.__reward89;}
let h=load();assert(!h.unlocked('expressblue'));assert(!h.unlocked('henna'));assert(!h.adventOpen());assert(!h.open(0));
for(const series of ['인스톨 연합','울트라 고양이 축제','하이퍼 고양이 축제'])assert(h.pools[series].some(u=>u.id==='henna'),series);
assert(h.uber.some(u=>u.id==='henna'));assert(!h.sr.some(u=>u.id==='expressblue'));assert(!Object.values(h.pools).flat().some(u=>u.id==='expressblue'));
h.prereq();assert(h.adventOpen());assert(h.open(0));assert(!h.open(1));
h.win(h.event.index,false);assert(!h.owned().includes('expressblue'));
h.win(h.event.index,true,.99);assert(!h.owned().includes('expressblue'));
h.win(h.event.index,true,0);assert(h.owned().includes('expressblue'));assert(h.unlocked('expressblue'));const plus=h.plus();h.win(h.event.index,true,0);assert.equal(h.owned().filter(x=>x==='expressblue').length,1);assert.deepEqual(h.plus(),plus);
for(const [k,d]of h.delivery.entries()){assert(h.open(k));const xp=h.xp();h.win(d.index,false);assert(!h.clears().includes(k));h.win(d.index);assert(h.clears().includes(k));assert(h.xp()>xp);}
const saves={};for(const key of ['red-battle-delivery89-v1','red-battle-cyclone-v1','red-battle-gacha-v1'])saves[key]=h.storage.getItem(key);
h=load(saves);assert.deepEqual(h.clears(),[0,1,2]);assert(h.owned().includes('expressblue'));
h=load({'red-battle-delivery89-v1':'[0,0,9,-1,"1"]'});assert.deepEqual(h.clears(),[0]);
console.log('PASS real gacha: Henna in 3 banners, advent-only Express Blue, locked fresh account, 30% success/failure/loss/duplicate reward, challenge unlocks/XP/save/reload');

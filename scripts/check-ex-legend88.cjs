const fs=require('fs'),path=require('path'),assert=require('assert/strict'),Module=require('module');
// Use the real gacha/progression modules, not the combat harness ownership stub.
const file=require.resolve('./full-harness.cjs'),m=new Module(file,module);
m.filename=file;m.paths=module.paths;
const source=fs.readFileSync(file,'utf8').replace("const DEFAULT_ADDONS=[","const DEFAULT_ADDONS=['gacha.js',").replace("+(i===0?PRELUDE:'')","+(i===0?'':'')").replace("'legend-ex-rewards-88.js'];","'progression.js','legend-ex-rewards-88.js'];");
m._compile(source,file);const make=m.exports;
function load(savedLegend={},owned=[]){make({fresh:true,savedLegend,savedStorage:{'red-battle-gacha-v1':JSON.stringify({owned})},extraSetup:`globalThis.__ex88={rules:LEGEND_EX88_REWARDS,owned:()=>[...gacha.owned],plus:()=>({...progression.plus}),recover:recoverLegendEx88,acquire:ACQUIRE_TEXT,stages:STAGES,specialDropOpen,oldSpecial:[RIBBON_START,CHART_START],world3:MAIN_STAGE_COUNT-1,oldLapis:MAIN_STAGE_COUNT+3,win:(k,c=1,won=true)=>{selectedStage=legendIdx(k);legendCrown=c;game.ended=false;harnessRuntimeFinish(won);},main:(i)=>{selectedStage=i;game.ended=false;Math.random=()=>0;harnessRuntimeFinish(true);}};`});return globalThis.__ex88;}
let h=load();assert.equal(h.owned().length,0);assert.equal(h.rules.length,7);// 기존 EX 5명 + 8.8 신규 EX 2명(390 원시에 깃든 혼·444 삽 하나에 건 목숨)
for(const r of h.rules){h.win(r.k);assert(h.owned().includes(r.id),r.id);const plus=h.plus();h.win(r.k);assert.deepEqual(h.plus(),plus,'replay must not grant +levels');assert(h.acquire[r.id].includes('첫 클리어 확정'));}
assert.equal(h.owned().length,7);
h=load({1:[133,165,201,254,323,390,444]});assert.equal(h.owned().length,7,'backfill all past clears');const plus=h.plus();assert.deepEqual(h.recover(),[]);assert.deepEqual(h.plus(),plus);
h=load({4:[165]},['garnet']);assert(h.owned().includes('selenite'));assert(h.owned().includes('garnet'),'keep legacy ownership');assert(!h.owned().includes('lapis'));
h=load();h.win(165,1,false);assert.equal(h.owned().length,0,'loss grants nothing');h.main(h.world3);assert(!h.owned().includes('selenite'),'world chapter no longer grants EX');h.main(h.oldLapis);assert(!h.owned().includes('lapis'),'old special no longer grants EX');h.win(7);h.win(7,2);assert(!h.owned().includes('garnet'));assert(!h.owned().includes('topaz'));
h=load({1:[390,444]});assert(h.owned().includes('monochromerainbow')&&h.owned().includes('sunset'),'new EX backfill');assert(!h.owned().includes('ribbonchart'));assert(!h.owned().includes('ribbonorange'));
for(const i of h.oldSpecial){assert(['ribbonorange','ribbonchart'].includes(h.stages[i].special.item));h.main(i);assert(h.owned().includes(h.stages[i].special.item),'advent still grants ribbon');}
console.log('PASS: 7 guaranteed stage rewards (5 legacy EX + 2 new 8.8 EX), historical/crown backfill, legacy ownership, no duplicate +levels, no loss reward, old legend/story routes disabled; ribbon advent drops preserved');

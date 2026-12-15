const fs=require('fs'),assert=require('node:assert/strict'),Module=require('module');
const file=require.resolve('./full-harness.cjs'),m=new Module(file,module);m.filename=file;m.paths=module.paths;
const src=fs.readFileSync(file,'utf8').replace("const DEFAULT_ADDONS=[","const DEFAULT_ADDONS=['gacha.js',").replace("+(i===0?PRELUDE:'')","+(i===0?'':'')").replace("'legend-ex-rewards-88.js',","'progression.js','legend-ex-rewards-88.js',");
m._compile(src.replace('allyUnlocked=()=>true;',''),file);
const e=m.exports({extraSetup:`
const t='strollerlime',stage=CYCLONE_EVENTS.find(e=>e.id==='dreamkeeper');
globalThis.limeTest={stage,drop:()=>{selectedStage=stage.index;game.ended=false;harnessRuntimeFinish(true);},gacha,owns:()=>allyUnlocked(t),open:()=>specialDropOpen(STAGES[stage.index].special),name:ev=>unitDisplayName(t,false,ev),combat(){
selectedStage=0;deck=[t];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;addUnit(t);addUnit('dog',false,1000);addUnit('bore',false,1000);
const [u,d,b]=game.units;console.log(game.units.map(v=>v.type));u.x=60;d.x=55;b.x=54;
for(const v of game.units)v.emerging=false;
fire(u,d);
console.log('hit',d.max-d.hp,d.freezeUntil,d.kbTime,b.max-b.hp,b.freezeUntil,b.kbTime);
return [d.max-d.hp,d.freezeUntil,d.kbTime,b.max-b.hp,b.freezeUntil||0,b.kbTime,traitMult(u.stats,data.units.dog)[1],traitMult(u.stats,data.units.bore)[1]]}};
`});
const t='strollerlime',a=globalThis.limeTest;
assert.equal(a.owns(),false);assert.equal(a.open(),true);assert.equal(a.name(false),'유모차 라임');assert.equal(a.name(true),'음료 카트 라임');assert.equal(e.unitStats(t).hp,45000);assert.equal(e.unitStats(t).atk,8500);console.log(a.name(false),a.name(true),e.unitStats(t).hp,e.unitStats(t).atk,a.owns(),a.open());
let got=0;for(let i=0;i<1000;i++){a.gacha.owned=a.gacha.owned.filter(v=>v!==t);a.drop();if(a.gacha.owned.includes(t))got++}
console.log('reward',got);
assert(got>225&&got<375);for(let i=0;i<100&&!a.owns();i++)a.drop();
assert(a.owns());assert(!a.open());const [dmg,freeze,push,other,of,op,res,normal]=a.combat();assert.deepEqual([dmg,freeze,other,of,op,res,normal],[8500,1,8500,0,0,.25,1]);assert(push>0);console.log('PASS');process.exit(0)

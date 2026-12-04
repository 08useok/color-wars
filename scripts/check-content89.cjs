const assert=require('assert/strict'),fs=require('fs'),make=require('./full-harness.cjs');
const added=['assets/allies89-motion/atlas.js','allies-89.js','enemies-89-atlases.js','enemies-89.js','true-legend89.js','stages-89.js'];
const active=make.DEFAULT_ADDONS.filter(f=>!['enemies-89b-atlases.js','enemies-89b.js','true-legend89b.js'].includes(f));
const before=make({addons:active.filter(f=>!added.includes(f))});
const e=make({addons:active,extraSetup:`globalThis.__content89={maps:TRUELEGEND89_DATA,subs:TRUELEGEND89_SUBS,advent:HANNYA89_EVENT,delivery:DELIVERY89,progress:legendProgress,clears:cleared,open:legendSubOpen,eventOpen:cycloneStageOpen,deliveryOpen:delivery89Open,select:i=>selectedStage=i,spawns:updateStageSpawns,bases:data.bases,resolve:resolveAttack,atlas:NEW_ATLASES,random:n=>{Math.random=()=>n;},el:()=>document.createElement('div')};`}),h=globalThis.__content89;
assert.deepEqual(e.stageList.slice(0,before.stageList.length),before.stageList,'old stage IDs/content preserved');
for(const [id,s]of Object.entries(before.units))assert.deepEqual(e.units[id],s,id+' existing unit');
assert.equal(e.stageList.length,before.stageList.length+22);assert.equal(h.maps.length,18);assert.equal(e.roster.length,before.roster.length+2);
const refs=require('../reference-sheets/true-legend/stages.json').slice(22,25);let ruleCount=0;
for(const [j,row]of h.maps.entries()){
 const k=451+j,i=e.legendIdx(k),s=e.stageList[i],raw=refs[Math.floor(j/6)].stages[j%6];assert.equal(i,before.stageList.length+j);assert.equal(s.hp,raw.castleHp);assert.equal(s.maxEnemies,raw.max);assert.equal(s.originalWidth,raw.width);assert(s.originalSchedule);
 const enemies=raw.enemies.filter(r=>!r[2].endsWith('#023'));assert.equal(row.rules.length,enemies.length);
 for(const [n,r]of row.rules.entries()){ruleCount++;assert(e.units[r.type],r.type);assert(h.atlas[r.type]?.sheet);assert(fs.existsSync(h.atlas[r.type].sheet.split('?')[0]));assert.equal(r.mag,parseInt(enemies[n][3]));const hp=parseInt(enemies[n][5]),f=Number(enemies[n][6])/30;if(hp===100)assert.equal(r.at.t,f);else{assert.equal(r.at.hp,hp);assert.equal(r.firstDelay||0,f);}}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),[1,1.3,1.7,1]);
}
let sub=e.legendSubOf(451);h.progress[1].length=0;assert(!h.open(sub));for(let k=445;k<=450;k++)h.progress[1].push(k);assert(h.open(sub));assert(!h.open(sub+1));for(let k=451;k<=456;k++)h.progress[1].push(k);assert(h.open(sub+1));
make({savedLegend:{1:[0,450,451,468],2:[451],3:[468],4:[456]},extraSetup:'globalThis.__restored89=legendProgress;'});for(const [c,list]of Object.entries({1:[0,450,451,468],2:[451],3:[468],4:[456]}))for(const k of list)assert(globalThis.__restored89[c].includes(k),'restore '+c+'/'+k);
for(const [id,target]of Object.entries({expressblue:{hp:45000,atk:70000,range:160,cost:900},henna:{hp:150000,atk:42000,range:440,cost:3750}})){
 const s=e.unitStats(id,30,2),one=e.unitStats(id,30,1);assert(Math.abs(s.hp-target.hp)<=3,id+' HP');assert(Math.abs(s.atk-target.atk)<=3,id+' attack');assert.equal(Math.round(s.range/.034),target.range);assert.equal(one.range,s.range);assert.equal(one.cost,s.cost);assert.equal(s.cost,target.cost);
 for(const form of ['', 'evolved']){const a=form?h.atlas[id][form]:h.atlas[id];for(const [mode,n]of Object.entries({walk:6,idle:4,attack:8,hurt:2}))assert.equal(a[mode].length,n);assert(fs.existsSync(a.sheet));}
}
assert.equal(e.gradeOf('expressblue'),'sr');assert.equal(e.gradeOf('henna'),'uber');assert.deepEqual(e.unitStats('henna',30,2).massiveVs,['red','black']);assert(e.unitStats('henna',30,2).immune.weaken);
const game=e.getGame();game.elapsed=10;game.ended=false;
function unit(type,ally,x,stats){return{type,ally,x,stats,hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,el:h.el()};}
const attacker=unit('hannya',false,45,e.units.hannya),victim=unit('red',true,50,{...e.units.red,knockbacks:1});h.random(0);game.units=[attacker,victim];e.damage(victim,1,attacker);assert.equal(victim.atkDownMult,.25);assert.equal(victim.atkDownUntil,15);
const henna=unit('henna',true,50,e.unitStats('henna',30,2));game.units=[attacker,henna];e.damage(henna,1,attacker);assert(!henna.atkDownUntil,'Henna weaken immune');
for(const form of [1,2]){const blue=unit('expressblue',true,50,e.unitStats('expressblue',30,form));assert(blue.stats.immune.weaken);game.units=[attacker,blue];e.damage(blue,1,attacker);assert.equal(blue.hp,1e8-1,'direct damage still applies');assert(!blue.atkDownUntil,'Express Blue form '+form+' weaken immune');}
const dober=unit('angeldober',false,45,e.units.angeldober),target=unit('red',true,50,{...e.units.red,knockbacks:1});game.units=[dober,target];game.surges=[];h.random(.99);h.resolve(dober,target);assert(target.hp<1e8,'direct hit survives failed surge roll');assert.equal(game.surges.length,0);h.random(0);h.resolve(dober,target);assert.equal(game.surges.length,1);assert.equal(Math.ceil(game.surges[0].dur/game.surges[0].tick),3);
assert.equal(e.units.miniundeadcyclone.reviveCount,1);assert.equal(e.units.miniundeadcyclone.reviveHp,1);assert.equal(e.units.miniundeadcyclone.burrow.times,1);assert.equal(e.units.metalkoala.hp,150);assert.equal(e.units.metalkoala.wave.chance,1);
h.select(h.advent.index);e.reset();const battle=e.getGame();Object.assign(battle,{running:true,ended:false,tutorial:99,elapsed:0});h.bases.enemy.hp=0;assert.equal(h.bases.enemy.hp,1);battle.elapsed=9.9;h.spawns(9.9);assert(!battle.units.some(u=>u.type==='hannya'));battle.elapsed=10;h.spawns(.1);assert(battle.units.some(u=>u.type==='hannya'),'original 300-frame boss appearance');
console.log('PASS content89: 18 original maps/'+ruleCount+' rules, 4 original enemies, 2 allies/80 frames, 3 challenges+advent, append/save/unlocks/crowns, real weaken/immunity/surge and 10-second boss trigger');

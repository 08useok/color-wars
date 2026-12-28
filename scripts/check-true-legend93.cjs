// 신레전드 DB 31~36장(키 505~540)과 신규 적 5종 검사.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),added=['enemies-93-atlases.js','enemies-93.js','true-legend92.js','true-legend93.js'];
const later=['enemies-95-atlases.js','enemies-95.js','third-forms-95.js','talents-95.js','behemoth-stages-95.js','enemies-100-atlases.js','enemies-100.js','aku-stages-100.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js','enemies-103b-atlases.js','enemies-103b.js','advents-103.js','enemies-103c-atlases.js','enemies-103c.js','zombie-cosmos2-data.js','zombie-cosmos2.js','colossus-103.js'],base=make.DEFAULT_ADDONS.filter(f=>!later.includes(f)),before=make({addons:base.filter(f=>!added.includes(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={stages:JSON.stringify(before.stageList),n:before.stageList.length,units:JSON.parse(JSON.stringify(before.units)),spawns:globalThis.__b};
const e=make({addons:base,extraSetup:`globalThis.__t={maps:[...TRUELEGEND92_DATA,...TRUELEGEND93_DATA],spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,progress:legendProgress,open:legendSubOpen,select:i=>selectedStage=i,fire,update,surges:updateSurges,wave:launchWave,fx:updateWaveFx,badges:codexTraitBadges,income:()=>incomeRate(),stars:LEGEND_STAR_RANGES,el:()=>document.createElement('div'),random:v=>Math.random=()=>v};`}),h=globalThis.__t,raw=require('../reference-sheets/true-legend/stages.json').slice(31,37);
assert.equal(e.stageList.length,b.n+36);assert.equal(JSON.stringify(e.stageList.slice(0,b.n)),b.stages,'기존 맵 그대로');
const old=JSON.parse(b.spawns);for(const k of Object.keys(old))assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(old[k]),'출현표 '+k);
for(const id of Object.keys(b.units))assert.deepEqual(JSON.parse(JSON.stringify(e.units[id])),b.units[id],id);
const keys={...require('../reference-sheets/content89/enemy-map.json'),...require('../reference-sheets/truelegend89b/enemy-map.json'),540:'borejr',543:'raynard',549:'mrmer',551:'ragingory',553:'elderdoron'};
let rules=0;for(const [j,m]of h.maps.entries()){
 const k=505+j,s=e.stageList[e.legendIdx(k)],r=raw[Math.floor(j/6)].stages[j%6],rows=r.enemies.filter(x=>!x[2].endsWith('#023'));
 assert.equal(e.legendIdx(k),b.n+j);assert.equal(s.hp,k===510?1200000:r.castleHp);assert.equal(s.originalWidth,r.width);assert.equal(s.maxEnemies,r.max);assert(s.originalSchedule);assert.equal(rows.length,m.rules.length);
 for(const [n,q]of m.rules.entries()){rules++;const db=rows[n][2].split('#')[1];if(keys[db])assert.equal(q.type,keys[db]);assert(e.units[q.type]&&h.atlases[q.type],q.type);assert(fs.existsSync(h.atlases[q.type].sheet.split('?')[0]));assert.equal(q.mag,parseInt(rows[n][3].replace(/,/g,'')));const hp=parseInt(rows[n][5]),f=Number(rows[n][6])/30;if(hp===100)assert.equal(q.at.t,f);else{assert.equal(q.at.hp,hp);assert.equal(q.firstDelay||0,f);}
  if(['surgecastle','cursecastle'].includes(q.type)){assert(!q.boss);assert.equal(e.units[q.type].hp*q.mag/100,s.hp);}}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),j<30?[1,1.3,1.7,1]:[1,1.3,1.6,1]);
}
{const s0=e.legendSubOf(505);h.progress[1].length=0;assert(!h.open(s0));for(let k=499;k<=504;k++)h.progress[1].push(k);assert(h.open(s0)&&!h.open(s0+1));}
const sub=e.legendSubOf(523);h.progress[1].length=0;assert(!h.open(sub));for(let k=517;k<=522;k++)h.progress[1].push(k);assert(h.open(sub)&&!h.open(sub+1));for(let k=523;k<=528;k++)h.progress[1].push(k);assert(h.open(sub+1)&&!h.open(sub+2));
// 신규 적 능력
h.select(e.legendIdx(534));e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,o)=>({type,ally,x,stats:{...e.units[type],...o},hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,atkCd:99,animTime:0,attackTime:0,flashTime:0,el:h.el()});
h.random(0);
const d=unit('elderdoron',false,30),near=unit('red',true,45,{knockbacks:1}),back=unit('red',true,5,{knockbacks:1}),far=unit('red',true,90,{knockbacks:1});g.units=[d,near,back,far];g.surges=[];
h.fire(d);assert(Math.abs(near.atkDownMult-.01)<1e-9&&near.atkDownUntil===41,'40초 1%');assert(back.hp<1e8,'뒤쪽까지');assert.equal(far.hp,1e8);assert.equal(g.surges.length,1);assert.equal(Math.round(g.surges[0].dur/g.surges[0].tick),8);
const money=g.money;let vanished=false,paid=0;for(let i=0;i<60&&!vanished;i++){const m=g.money;h.update(1/30);if(!g.units.includes(d)){vanished=true;paid=g.money-m-h.income()/30;}}assert(vanished,'한 번 공격하고 사라짐');assert(paid<1,'사라질 때 돈 없음 '+paid+' 수입 '+h.income());
const d2=unit('elderdoron',false,30),mez=unit('red',true,35,{slowChance:1,slowDuration:5,freezeChance:1,freezeDuration:5,atkDownPct:.5,atkDownChance:1,atkDownDuration:5,push:10});g.units=[d2,mez];
e.damage(d2,100,mez);assert.equal(d2.hp,1e8-100);assert(!d2.freezeUntil&&!d2.slowUntil&&!d2.atkDownUntil&&!d2.kbTime);
g.inWave=true;e.damage(d2,100,mez);g.inWave=false;g.inSurge=true;e.damage(d2,100,mez);g.inSurge=false;assert.equal(d2.hp,1e8-100,'파동·열파 무효');
const gory=unit('ragingory',false,30);g.units=[gory,mez];e.damage(gory,1,{...mez,stats:{...mez.stats,push:0}});assert(!gory.freezeUntil&&gory.slowUntil>0,'정지만 무효');
const mer=unit('mrmer',false,30),a1=unit('red',true,55,{knockbacks:1}),a2=unit('red',true,62,{knockbacks:1});g.units=[mer,a1,a2];h.wave(mer,mer.stats);for(let i=0;i<150;i++)h.fx(1/60);assert.equal(a1.hp,1e8-3200);assert.equal(a2.hp,1e8,'소파동 거리');assert(h.badges(e.units.mrmer).some(x=>x.startsWith('3레벨 소파동')));
const jr=unit('borejr',false,10),j1=unit('red',true,50,{knockbacks:1});g.units=[jr,j1];h.wave(jr,jr.stats);for(let i=0;i<150;i++)h.fx(1/60);assert.equal(j1.hp,1e8-4700);assert(h.badges(e.units.borejr).some(x=>x.startsWith('5레벨 소파동')));
const fox=unit('raynard',false,10),near2=unit('red',true,15,{knockbacks:1}),mid=unit('red',true,60,{knockbacks:1});g.units=[fox,near2,mid];g.surges=[];h.fire(fox);assert.equal(near2.hp,1e8,'사각지대');assert.equal(mid.hp,1e8-9800);assert.equal(Math.round(g.surges[0].dur/g.surges[0].tick),3);
make({savedLegend:{1:[505,522,523,540],2:[510,540],3:[530],4:[535]},extraSetup:'globalThis.__s=legendProgress;'});for(const [c,ks]of Object.entries({1:[505,522,523,540],2:[510,540],3:[530],4:[535]}))for(const k of ks)assert(globalThis.__s[c].includes(k));
console.log('별',[-3,-2,-1,0,1,2].map(j=>h.stars[sub+j].join('~')).join(' '));console.log('통과: 36맵 '+rules+'개 출현 규칙 원작 일치, 기존 '+b.n+'맵·동료·적 그대로, 열림·저장·왕관·신규 적 능력');process.exit(0);

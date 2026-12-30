// 신레전드 DB 37·38장(키 541~547, 7맵): 원작 출현표·성 체력과 1:1인지, 기존 맵이 그대로인지, 열림·저장·왕관을 검사한다.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),K0=541,N=7;
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]|ancient-seed-104/.test(f)&&!/true-legend10[123]|-10[23]|zombie-cosmos2/.test(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={n:before.stageList.length,stages:JSON.stringify(before.stageList),spawns:JSON.parse(globalThis.__b)};
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]|ancient-seed-104/.test(f)&&!/-10[23]|true-legend10[23]|zombie-cosmos2/.test(f)),extraSetup:'globalThis.__t={maps:TRUELEGEND101_DATA,subs:LEGEND_SUBS,spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,progress:legendProgress,open:legendSubOpen,names:UNIT_NAMES,stars:LEGEND_STAR_RANGES};'}),h=globalThis.__t;
const raw=require('../reference-sheets/true-legend/stages.json').slice(37,39),flat=raw.flatMap((c,i)=>c.stages.map(s=>({...s,sub:i}))),keys={...require('../reference-sheets/content89/enemy-map.json'),554:'devilwan'},skip=['023','576'];
assert.equal(flat.length,N);assert.equal(e.stageList.length,b.n+N);assert.equal(JSON.stringify(e.stageList.slice(0,b.n)),b.stages,'기존 맵 그대로');for(const k in b.spawns)assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(b.spawns[k]),'출현표 '+k);
let rules=0;for(const [j,r]of flat.entries()){
 const k=K0+j,i=e.legendIdx(k),s=e.stageList[i],m=h.maps[j],rows=r.enemies.filter(x=>!skip.includes(x[2].split('#')[1]));
 assert.equal(i,b.n+j);assert.equal(s.hp,r.castleHp);assert.equal(s.originalWidth,r.width);assert.equal(s.maxEnemies,r.max);assert.equal(s.xp,r.xp);assert(s.originalSchedule);assert.equal(rows.length,m.rules.length);
 for(const [n,q]of m.rules.entries()){rules++;const [boss,,name,mag,count,hp,first,delay]=rows[n],f=Number(first)/30,id=name.split('#')[1];
  assert.equal(q.type,keys[id],name);assert(e.units[q.type]&&h.names[q.type]&&fs.existsSync(h.atlases[q.type].sheet.split('?')[0]),q.type);
  assert.equal(q.mag,parseInt(mag.replace(/,/g,'')));assert.equal(q.count,count==='無制限'?undefined:Number(count));assert.equal(!!q.boss,boss==='BOSS');
  if(hp==='100％')assert.equal(q.at.t,f);else{assert.equal(q.at.hp,parseInt(hp));assert.equal(q.firstDelay||0,f);}
  if(delay==='-')assert.equal(q.delay,undefined);else{const d=delay.split('～').map(Number);assert.deepEqual([...q.delay],[d[0]/30,(d[1]??d[0])/30]);}
  if(q.type==='dogebase')assert.equal(e.units.dogebase.hp*q.mag/100,s.hp,'성 유닛 체력');}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),[1,1.3,1.5,1]);
}
const sub=e.legendSubOf(K0);assert.equal(h.subs.length,sub+2);assert.equal(h.subs[sub-1].name,'앞길을 가로막는 자들의 성');
const put=(a,z)=>{for(let k=a;k<=z;k++)h.progress[1].push(k);};h.progress[1].length=0;assert(!h.open(sub));put(535,540);assert(h.open(sub)&&!h.open(sub+1));put(541,546);assert(h.open(sub+1));
make({savedLegend:{1:[540,541,547],3:[546]},extraSetup:'globalThis.__s=legendProgress;'});for(const [c,ks]of Object.entries({1:[540,541,547],3:[546]}))for(const k of ks)assert(globalThis.__s[c].includes(k),'저장 '+k);
console.log('별',h.stars[sub].join('~'),h.stars[sub+1].join('~'));console.log(`통과: 7맵 출현 규칙 ${rules}개 원작 일치, 기존 ${b.n}맵 그대로, 열림·저장·왕관`);process.exit(0);

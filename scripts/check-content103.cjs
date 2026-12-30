// 10.3: 신규 적 3종 원작 수치, 신레전드 40장 6맵(키 554~559) 출현표가 원작과 1:1인지, 기존 맵·적이 그대로인지, 열림을 검사한다.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),later=f=>/enemies-103[bc]|advents-103|zombie-cosmos2|colossus-103/.test(f),isNew=f=>/enemies-103|true-legend103|advents-103|zombie-cosmos2|colossus-103/.test(f),R='reference-sheets/content103/';
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-7]/.test(f)&&!isNew(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={n:before.stageList.length,stages:JSON.stringify(before.stageList),units:JSON.parse(JSON.stringify(before.units)),spawns:JSON.parse(globalThis.__b)};
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-7]/.test(f)&&!later(f)),extraSetup:'globalThis.__t={maps:TRUELEGEND103_DATA,subs:LEGEND_SUBS,spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,progress:legendProgress,open:legendSubOpen,names:UNIT_NAMES,badges:codexTraitBadges,order:ENEMY_ORDER};'}),h=globalThis.__t;
assert.equal(e.stageList.length,b.n+6);assert.deepEqual(JSON.parse(JSON.stringify(e.stageList.slice(0,b.n))),JSON.parse(b.stages),'기존 맵');
for(const k in b.spawns)assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(b.spawns[k]),'출현표 '+k);for(const id in b.units)assert.deepEqual(JSON.parse(JSON.stringify(e.units[id])),b.units[id],id);
const num=x=>Number(x.replace(/,/g,'')),near=(a,x,m)=>assert(Math.abs(a-x)<.006,m+' '+a+' '+x),clean=t=>t.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|');
const NEW={midnightdeer:588,deathkory:590,redenerg:594};
for(const [id,no]of Object.entries(NEW)){
 const t=clean(fs.readFileSync(R+'enemy-'+no+'.html','utf8')),p=t.slice(t.lastIndexOf('倍率リセット')),q=r=>p.match(r)?.slice(1),s=e.units[id];
 assert.equal(s.hp,num(q(/体力\|([\d,]+)/)[0]),id);assert.equal(s.atk,num(q(/攻撃力\|([\d,]+)/)[0]),id);assert.equal(s.knockbacks,num(q(/KB\|(\d+)/)[0]));near(s.interval,+q(/攻撃頻度\|([\d.]+)秒/)[0],id+' 간격');near(s.windup,+q(/攻撃発生\|([\d.]+)秒/)[0],id+' 선딜');
 near(s.speed,+q(/速度\|(\d+)/)[0]*.5367,id);near(s.range,+q(/射程\|(\d+)/)[0]*.034,id);assert.equal(!!s.area,q(/範囲\|(単体|範囲)/)[0]==='範囲');assert.equal(s.reward,Math.round(num(q(/お金\|([\d,]+)/)[0])/3.95),id+' 돈');
 const sh=q(/悪魔シールド HP\|([\d,]+)\|（KB時 HP\|([\d,]+)/);if(sh){assert.equal(s.shield.hp,num(sh[0]));assert.equal(s.shield.hp*s.shield.regen,num(sh[1]));}else assert(!s.shield);
 assert(s.attackDuration<=s.interval+1e-9&&s.attackDuration>=s.windup);assert(fs.existsSync(h.atlases[id].sheet.split('?')[0]));assert.equal(h.order.filter(x=>x===id).length,1);
}
near(e.units.deathkory.wave.reach,1467.5*.034);{const s=e.units.redenerg;near(s.surge.start,150*.034);near(s.surge.end,350*.034);near(s.surge.dur,4/3);assert.equal(s.blowChance,1);}
const keys={...require('../reference-sheets/content89/enemy-map.json'),...require('../reference-sheets/truelegend89b/enemy-map.json'),...require('../reference-sheets/content93/enemy-map.json'),524:'cursecastle',554:'devilwan',555:'infernyoro',556:'cerberose',558:'hellgorilla',559:'akubehemoth',560:'akkuma',561:'magaou',585:'madew',588:'midnightdeer',589:'devilkatsuya',590:'deathkory',594:'redenerg'};
let rules=0;const raw=require('../reference-sheets/true-legend/stages.json')[40].stages;assert.equal(raw.length,6);
for(const [j,r]of raw.entries()){const k=554+j,i=e.legendIdx(k),s=e.stageList[i],m=h.maps[j],rows=r.enemies.filter(x=>!['023','576'].includes(x[2].split('#')[1]));
 const castle=rows.find(x=>x[2].endsWith('#524'));assert.equal(s.hp,castle?parseInt(castle[3])/100*3000:r.castleHp,r.name);assert.equal(s.hp,r.castleHp);assert.equal(s.originalWidth,r.width);assert.equal(s.maxEnemies,r.max);assert.equal(s.xp,r.xp);assert.equal(rows.length,m.rules.length);
 for(const [n,q]of m.rules.entries()){rules++;const [boss,,name,mag,count,hp,first,delay]=rows[n],f=+first/30;assert.equal(q.type,keys[name.split('#')[1]],name);assert(e.units[q.type],q.type);assert.equal(q.mag,num(mag.replace('％','')));assert.equal(q.count,count==='無制限'?undefined:+count);assert.equal(!!q.boss,boss==='BOSS');
  if(hp==='100％')assert.equal(q.at.t,f);else{assert.equal(q.at.hp,parseInt(hp));assert.equal(q.firstDelay||0,f);}if(delay==='-')assert.equal(q.delay,undefined);else{const d=delay.split('～').map(Number);assert.deepEqual([...q.delay],[d[0]/30,(d[1]??d[0])/30]);}}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),[1,1.3,1.5,1]);}
const sub=e.legendSubOf(554);assert.equal(h.subs.length,sub+1);assert.equal(h.subs[sub].name,'데드 히트 랜드');h.progress[1].length=0;h.progress[1].push(548,549,550,551,552);assert(!h.open(sub));h.progress[1].push(553);assert(h.open(sub));
const res=require('./deployment-resources.cjs').publishedResources;for(const f of ['enemies-103.js','enemies-103-atlases.js','true-legend103.js',...Object.keys(NEW).map(x=>'assets/anim_'+x+'.webp')]){assert(res('10.3.0').includes(f));assert(!res('10.2.0').includes(f));}
console.log(Object.keys(NEW).map(id=>h.names[id]+': '+h.badges(e.units[id]).join(' · ')).join('\n'));
console.log(`통과: 적 3종, 6맵 출현 규칙 ${rules}개 원작 일치, 기존 ${b.n}맵 그대로, 열림`);process.exit(0);

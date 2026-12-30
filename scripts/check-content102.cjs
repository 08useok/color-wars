// 10.2: 신규 적 5종 원작 수치, 신레전드 39장 6맵(키 548~553)·강림 2맵 출현표가 원작과 1:1인지, 기존 맵·적이 그대로인지, 열림·저장·보상을 검사한다.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),isNew=f=>/-10[2-8]|true-legend10[23]|zombie-cosmos2/.test(f),R='reference-sheets/content102/';
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!isNew(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={n:before.stageList.length,stages:JSON.stringify(before.stageList),units:JSON.parse(JSON.stringify(before.units)),spawns:JSON.parse(globalThis.__b)};
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[3-8]|true-legend103|zombie-cosmos2/.test(f)),extraSetup:'globalThis.__t={maps:TRUELEGEND102_DATA,subs:LEGEND_SUBS,spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,progress:legendProgress,open:legendSubOpen,names:UNIT_NAMES,adv:ADVENTS102,advOpen:cycloneStageOpen,cleared,aku:[AKU100_START,AKU100_END],clears:cycloneClears,ch1:CHAPTER1_LEN,badges:codexTraitBadges,order:ENEMY_ORDER};'}),h=globalThis.__t;
assert.equal(e.stageList.length,b.n+8);{const was=JSON.parse(b.stages),now=JSON.parse(JSON.stringify(e.stageList.slice(0,b.n))),i=e.legendIdx(534);assert.equal(now[i].exReward88,'terracotta');delete now[i].exReward88;assert(now[i].desc.startsWith(was[i].desc));now[i].desc=was[i].desc;assert.deepEqual(now,was,'기존 맵(35장 보상 설명만 추가)');};for(const k in b.spawns)assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(b.spawns[k]),'출현표 '+k);for(const id in b.units)assert.deepEqual(JSON.parse(JSON.stringify(e.units[id])),b.units[id],id);
// 적 수치
const num=x=>Number(x.replace(/,/g,'')),near=(a,x,m)=>assert(Math.abs(a-x)<.006,m+' '+a+' '+x),clean=t=>t.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|');
for(const [id,no]of Object.entries({devilcyclone:562,catqueen:575,madew:585,sisterdevil:586,devilkatsuya:589})){
 const t=clean(fs.readFileSync(R+'enemy-'+no+'.html','utf8')),p=t.slice(t.lastIndexOf('倍率リセット')),q=r=>p.match(r)?.slice(1),s=e.units[id];
 assert.equal(s.hp,num(q(/体力\|([\d,]+)/)[0]),id);assert.equal(s.atk,num(q(/攻撃力\|([\d,]+)/)[0]),id);assert.equal(s.knockbacks,num(q(/KB\|(\d+)/)[0]));near(s.interval,+q(/攻撃頻度\|([\d.]+)秒/)[0],id+' 간격');near(s.windup,+q(/攻撃発生\|([\d.]+)秒/)[0],id+' 선딜');
 near(s.speed,+q(/速度\|(\d+)/)[0]*.5367,id);near(s.range,+q(/射程\|(\d+)/)[0]*.034,id);assert.equal(!!s.area,q(/範囲\|(単体|範囲)/)[0]==='範囲');assert.equal(s.reward,Math.round(num(q(/お金\|([\d,]+)/)[0])/3.95),id+' 돈');
 const sh=q(/悪魔シールド HP\|([\d,]+)\|（KB時 HP\|([\d,]+)/);if(sh){assert.equal(s.shield.hp,num(sh[0]));assert.equal(s.shield.hp*s.shield.regen,num(sh[1]));}else assert(!s.shield);
 assert(s.attackDuration<=s.interval+1e-9&&s.attackDuration>=s.windup);assert(fs.existsSync(h.atlases[id].sheet.split('?')[0]));assert.equal(h.order.filter(x=>x===id).length,1);
}
{const k=e.units.devilkatsuya;assert.deepEqual(k.hits.map(x=>[Math.round(k.atk*x.share),+x.at.toFixed(2)]),[[15000,1.07],[10000,1.73],[5000,2.4]]);const m=e.units.madew.surge;near(m.start,150*.034);near(m.end,750*.034);const c=e.units.catqueen;near(c.wave.reach,1467.5*.034);near(c.backRange,630*.034);near(c.zoneMax,620*.034);}
// 39장
const keys={...require('../reference-sheets/content89/enemy-map.json'),...require('../reference-sheets/truelegend89b/enemy-map.json'),...require('../reference-sheets/content93/enemy-map.json'),543:'raynard',523:'johnleon',554:'devilwan',555:'infernyoro',556:'cerberose',557:'guiltypeng',558:'hellgorilla',559:'akubehemoth',560:'akkuma',585:'madew',586:'sisterdevil',589:'devilkatsuya'};
let rules=0;const raw=require('../reference-sheets/true-legend/stages.json')[39].stages;assert.equal(raw.length,6);
for(const [j,r]of raw.entries()){const k=548+j,i=e.legendIdx(k),s=e.stageList[i],m=h.maps[j],rows=r.enemies.filter(x=>!['023','576'].includes(x[2].split('#')[1]));
 assert.equal(s.hp,r.castleHp);assert.equal(s.originalWidth,r.width);assert.equal(s.maxEnemies,r.max);assert.equal(s.xp,r.xp);assert.equal(rows.length,m.rules.length);
 for(const [n,q]of m.rules.entries()){rules++;const [boss,,name,mag,count,hp,first,delay]=rows[n],f=+first/30;assert.equal(q.type,keys[name.split('#')[1]],name);assert(e.units[q.type],q.type);assert.equal(q.mag,num(mag.replace('％','')));assert.equal(q.count,count==='無制限'?undefined:+count);assert.equal(!!q.boss,boss==='BOSS');
  if(hp==='100％')assert.equal(q.at.t,f);else{assert.equal(q.at.hp,parseInt(hp));assert.equal(q.firstDelay||0,f);}if(delay==='-')assert.equal(q.delay,undefined);else{const d=delay.split('～').map(Number);assert.deepEqual([...q.delay],[d[0]/30,(d[1]??d[0])/30]);}}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),[1,1.3,1.5,1]);}
const sub=e.legendSubOf(548);assert.equal(h.subs.length,sub+1);assert.equal(h.subs[sub].name,'마해역의 빅쿠라항');h.progress[1].length=0;h.progress[1].push(541,542,543,544,545,546);assert(!h.open(sub));h.progress[1].push(547);assert(h.open(sub));
// 강림: 원작 페이지의 표와 대조
h.cleared.length=0;
const advKeys={'0120':'redsnache','0554':'devilwan','0556':'cerberose','0558':'hellgorilla','0562':'devilcyclone','0048':'darkdog','0054':'shadowboxer','0115':'heavenlyhippoe','0575':'catqueen'};
for(const [n,file]of [['megasatan','stage-001-259-001'],['temptation','stage-001-272-001']]){
 const ev=h.adv.find(x=>x.id===n),s=e.stageList[ev.index],html=fs.readFileSync(R+file+'.html','utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),t=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),g=r=>num(t.match(r)[1]);
 assert.equal(s.hp,g(/城体力 ([\d,]+)/));assert.equal(s.maxEnemies,g(/最大出現数 ([\d,]+)/));assert.equal(s.xp,g(/獲得XP ([\d,]+)/));assert.equal(s.originalWidth,g(/ステージ幅 ([\d,]+)/));
 const T=t.slice(t.lastIndexOf('再出現間隔')),rows=[...T.matchAll(/(\d{4}) \S+ (BOSS )?\S+ ([\d,]+)％ [\d,]+％ (無制限|\d+体) (戦闘開始|城体力 (\d+)％) ([\d.]+)秒(?= (－|([\d.]+)(?:～([\d.]+))?秒|\d{4} |にゃんこ))/g)].filter(m=>m[1]!=='0576');
 assert.equal(rows.length,ev.rules.length,n+' '+rows.length);
 for(const [i,m]of rows.entries()){rules++;const q=ev.rules[i],w=n+' '+i;assert.equal(q.type,advKeys[m[1]],w);assert.equal(!!q.boss,!!m[2],w);assert.equal(q.mag,num(m[3]),w);assert.equal(q.count,m[4]==='無制限'?undefined:parseInt(m[4]),w);if(m[6]){assert.equal(q.at.hp,+m[6],w);near(q.firstDelay,+m[7],w);}else near(q.at.t,+m[7],w);near(q.delay[0],+(m[9]||0),w);near(q.delay[1],+(m[10]||m[9]||0),w);}
 {const id={megasatan:'rust',temptation:'indiaink'}[n];assert.equal(ev.reward,id);assert.equal(s.special.item,id);assert.equal(s.special.chance,.3);assert.equal(s.special.xp,17860);}assert(s.noContinue);assert(!h.advOpen(ev));
}
const ev=id=>h.adv.find(x=>x.id===id);h.cleared.push(h.ch1*3-1);assert(h.advOpen(ev('megasatan'))&&!h.advOpen(ev('temptation')));for(let i=h.aku[0];i<h.aku[1];i++)if(!h.cleared.includes(i))h.cleared.push(i);assert(h.advOpen(ev('temptation')));
console.log(Object.keys({devilcyclone:1,catqueen:1,madew:1,sisterdevil:1,devilkatsuya:1}).map(id=>h.names[id]+': '+h.badges(e.units[id]).join(' · ')).join('\n'));
console.log(`통과: 적 5종, 8맵 출현 규칙 ${rules}개 원작 일치, 기존 ${b.n}맵 그대로, 열림`);process.exit(0);

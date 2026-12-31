// 10.5: 신규 적 3종 원작 수치·능력, 신레전드 41~43장 18맵(키 560~577) 출현표가 원작과 1:1인지, 기존 맵·적이 그대로인지, 열림을 검사한다.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),isNew=f=>/-108/.test(f),R='reference-sheets/content108/';
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!isNew(f)&&!f.includes('allies-105')&&f!=='third-forms-105.js'),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={n:before.stageList.length,stages:JSON.stringify(before.stageList),units:JSON.parse(JSON.stringify(before.units)),spawns:JSON.parse(globalThis.__b)};
const e=make({extraSetup:'globalThis.__t={maps:TRUELEGEND108_DATA,fruit:ANCIENT_FRUIT_STAGES,recF:recoverAncientFruit,recS:recoverAncientSeed,F:ancientFruit,S:ancientSeed,add:k=>{const n=game.units.length;addUnit(k);if(game.units.length!==n+1)throw Error("소환 실패 "+k);return game.units.at(-1)},hit:(v,n,u)=>damage(v,n,u),rnd:f=>Math.random=f,fireAt:(u,n)=>{u.currentHit=u.stats.hits[n];fire(u,undefined,u.stats.hits[n].share);u.currentHit=null},subs:LEGEND_SUBS,spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,progress:legendProgress,open:legendSubOpen,names:UNIT_NAMES,badges:codexTraitBadges,order:ENEMY_ORDER};'}),h=globalThis.__t;
assert.equal(e.stageList.length,b.n+18);assert.deepEqual(JSON.parse(JSON.stringify(e.stageList.slice(0,b.n))),JSON.parse(b.stages),'기존 맵');
for(const k in b.spawns)assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(b.spawns[k]),'출현표 '+k);for(const id in b.units)assert.deepEqual(JSON.parse(JSON.stringify(e.units[id])),b.units[id],id);
const num=x=>Number(x.replace(/,/g,'')),near=(a,x,m)=>assert(Math.abs(a-x)<.006,m+' '+a+' '+x),clean=t=>t.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|');
const NEW={naala:601,lildoge:610,golemsunfish:611};
for(const [id,no]of Object.entries(NEW)){
 const t=clean(fs.readFileSync(R+'enemy-'+no+'.html','utf8')),p=t.slice(t.lastIndexOf('倍率リセット')),q=r=>p.match(r)?.slice(1),s=e.units[id];
 assert.equal(s.hp,num(q(/体力\|([\d,]+)/)[0]),id);assert.equal(s.atk,num(q(/攻撃力\|([\d,]+)/)[0]),id);assert.equal(s.knockbacks,num(q(/KB\|(\d+)/)[0]));near(s.interval,+q(/攻撃頻度\|([\d.]+)秒/)[0],id+' 간격');near(s.windup,+q(/攻撃発生\|([\d.]+)秒/)[0],id+' 선딜');
 near(s.speed,+q(/速度\|(\d+)/)[0]*.5367,id);near(s.range,+q(/射程\|(\d+)/)[0]*.034,id);assert.equal(!!s.area,q(/範囲\|(単体|範囲)/)[0]==='範囲');assert.equal(s.reward,Math.round(num(q(/お金\|([\d,]+)/)[0])/3.95),id+' 돈');
 assert(s.attackDuration<=s.interval+1e-9&&s.attackDuration>=s.windup);assert(fs.existsSync(h.atlases[id].sheet.split('?')[0]));assert.equal(h.order.filter(x=>x===id).length,1);
}
{const z=(id,v)=>{assert.deepEqual(e.units[id].hits.map(x=>[Math.round(x.at*30),Math.round(x.share*e.units[id].atk),Math.round(x.abilities.zoneMin/.034),Math.round(x.abilities.zoneMax/.034)]),v,id)};
 z('naala',[[40,30000,1,201],[60,15000,200,400],[80,15000,400,600]]);z('golemsunfish',[[59,19600,150,650],[64,9800,650,1050],[69,2450,1050,1450]]);}
const keys={...require('../reference-sheets/content89/enemy-map.json'),...require('../reference-sheets/truelegend89b/enemy-map.json'),...require('../reference-sheets/content93/enemy-map.json'),524:'cursecastle',554:'devilwan',555:'infernyoro',556:'cerberose',558:'hellgorilla',559:'akubehemoth',560:'akkuma',561:'magaou',585:'madew',588:'midnightdeer',589:'devilkatsuya',590:'deathkory',594:'redenerg',551:'ragingory',586:'sisterdevil',526:'surgecastle',549:'mrmer',557:'guiltypeng',529:'zbrollow',601:'naala',602:'zapy',609:'giantbunny',610:'lildoge',611:'golemsunfish'};
let rules=0;const raw=require('../reference-sheets/true-legend/stages.json').slice(41,44).flatMap(c=>c.stages);assert.equal(raw.length,18);
for(const [j,r]of raw.entries()){const k=560+j,i=e.legendIdx(k),s=e.stageList[i],m=h.maps[j],rows=r.enemies.filter(x=>!['023','576'].includes(x[2].split('#')[1]));
 assert.equal(s.hp,r.castleHp);assert.equal(s.originalWidth,r.width);assert.equal(s.maxEnemies,r.max);assert.equal(s.xp,r.xp);assert.equal(rows.length,m.rules.length);
 for(const [n,q]of m.rules.entries()){rules++;const [boss,,name,mag,count,hp,first,delay]=rows[n],f=+first/30;assert.equal(q.type,keys[name.split('#')[1]],name);assert(e.units[q.type],q.type);assert.equal(q.mag,num(mag.replace('％','')));assert.equal(q.count,count==='無制限'?undefined:+count);assert.equal(!!q.boss,boss==='BOSS');
  if(hp==='100％')assert.equal(q.at.t,f);else{assert.equal(q.at.hp,parseInt(hp));assert.equal(q.firstDelay||0,f);}if(delay==='-')assert.equal(q.delay,undefined);else{const d=delay.split('～').map(Number);assert.deepEqual([...q.delay],[d[0]/30,(d[1]??d[0])/30]);}}
 assert.deepEqual([1,2,3,4].map(c=>e.legendCrownMult(c,e.legendSubOf(k))),j<12?[1,1.3,1.5,1]:[1,1.2,1.4,1]);}
const sub=e.legendSubOf(560);assert.equal(h.subs.length,sub+3);assert.deepEqual(h.subs.slice(sub).map(x=>x.name),['아롱사태 선포','천년수 명산','무드 비치']);
for(let n=0;n<3;n++){const s0=560+6*n;h.progress[1].length=0;for(let k=s0-6;k<s0-1;k++)h.progress[1].push(k);assert(!h.open(sub+n));h.progress[1].push(s0-1);assert(h.open(sub+n));}
{// 고대 개다래·씨앗: 새 장 마지막 맵 첫 클리어에 1개씩
 for(const k of [565,571,577])assert(h.fruit.includes(k));h.progress[1].length=0;h.F.got.length=0;h.S.got.length=0;const f=h.F.n,s=h.S.n;h.progress[1].push(565,577);h.recF();h.recS();assert.equal(h.F.n,f+2);assert.equal(h.S.n,s+2);h.recF();assert.equal(h.F.n,f+2);}
{// 능력: 타격별 범위·정지·저주, 공격 무효, 열파 무효
 e.setProfile({level:30});e.simulate(0,1,['red'],1,.2,'smart2');const RND=h.rnd,g=e.getGame();g.ended=false;g.running=true;g.paused=false;g.assetsLoading=false;g.money=1e9;g.units.length=0;const ally=Object.assign(h.add('dog'),{type:'red',ally:true,stats:e.unitStats('red')}),mine=()=>{g.units.push(ally);Object.assign(ally,{freezeUntil:0,cursedUntil:0,kbTime:0,emerging:false});return ally},H={naala:[.5,.25,.25],golemsunfish:[19600/31850,9800/31850,2450/31850]};
 const shot=(id,n,dist)=>{g.ended=false;g.running=true;g.units.length=0;const z=h.add(id),x=mine();z.emerging=false;z.x=20;x.x=20+dist*.034;x.stats={...x.stats,hp:1e7};x.hp=x.maxHp=1e7;x.freezeUntil=0;x.cursedUntil=0;z.stats={...z.stats};h.fireAt(z,n);return{lost:1e7-x.hp,atk:z.stats.atk,stop:x.freezeUntil>g.elapsed,curse:x.cursedUntil>g.elapsed}};
 RND(()=>.5);{
 for(const [id,n,d,on,st]of [['naala',0,100,1,1],['naala',0,300,0],['naala',1,300,1,1],['naala',1,500,0],['naala',2,500,1,1],['golemsunfish',0,100,0],['golemsunfish',0,400,1,1],['golemsunfish',1,800,1,0],['golemsunfish',2,1200,1,0],['golemsunfish',2,400,0]]){const r=shot(id,n,d);assert.equal(r.lost>0,!!on,id+n+' '+d);if(on){near(r.lost/(r.atk*H[id][n]),1,id+n);assert.equal(r.stop,!!st,id+n+'정지');assert.equal(r.curse,!!st,id+n+'저주');}}
 const p=()=>{g.ended=false;g.running=true;g.units.length=0;const z=h.add('lildoge'),x=mine();z.emerging=false;z.hp=1e6;return[z,x]};
 let [z,x]=p();h.hit(z,10,x);assert(z.hp<1e6,'20% 밖이면 맞음');[z,x]=p();RND(()=>.1);h.hit(z,10,x);assert.equal(z.hp,1e6);RND(()=>.9);h.hit(z,10,x);assert.equal(z.hp,1e6,'1초 동안 무효');g.elapsed+=1.1;h.hit(z,10,x);assert(z.hp<1e6);
 [z,x]=p();z.cursedUntil=g.elapsed+5;RND(()=>.1);h.hit(z,10,x);assert(z.hp<1e6,'저주면 봉인');
 [z,x]=p();const y=h.add('naala');y.emerging=false;y.hp=1e6;g.inSurge=true;h.hit(y,10,x);g.inSurge=false;assert.equal(y.hp,1e6,'열파 무효');}}
const res=require('./deployment-resources.cjs').publishedResources;for(const f of ['enemies-108.js','enemies-108-atlases.js','true-legend-108.js','legend-rewards-108.js',...Object.keys(NEW).map(x=>'assets/anim_'+x+'.webp')]){assert(res('10.5.0').includes(f));assert(!res('10.4.0').includes(f));}
console.log(Object.keys(NEW).map(id=>h.names[id]+': '+h.badges(e.units[id]).join(' · ')).join('\n'));
console.log(`통과: 적 3종, 18맵 출현 규칙 ${rules}개 원작 일치, 기존 ${b.n}맵 그대로, 열림`);process.exit(0);

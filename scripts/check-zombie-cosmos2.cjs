const a=require('assert'),fs=require('fs'),path=require('path');
const e=require('./full-harness.cjs')({extraSetup:"globalThis.__q={Z:ZOMBIE_CHAPTERS,M:ZOMBIE_OUTBREAK_ORIGINAL,S:STAGES,N:UNIT_NAMES,O:ENEMY_ORDER,A:NEW_ATLASES,rules:zombieRulesOf,avail:zombieAvailable,start:startOutbreak,save:zombieSave,of:zombieStagesOf,slot:()=>STAGES[ZOMBIE_SLOT],sp:()=>STAGE_SPAWNS[ZOMBIE_SLOT],xp:stageXP,finish:w=>harnessRuntimeFinish(w),clear:c=>{cleared=c},resolve:(u,t,s)=>resolveAttack(u,t,s),add:addUnit,up:d=>update(d),g:()=>game,mag:()=>alienMagnification(),surges:[]};{const b=launchSurge;launchSurge=function(u,d){const h=(game.surges||[]).length,r=b.apply(this,arguments);for(const s of (game.surges||[]).slice(h))__q.surges.push([s.lo,s.hi,s.dmg,u.type]);return r}};"});
const q=globalThis.__q,src=JSON.parse(fs.readFileSync(path.join(__dirname,'../reference-sheets/zombie-cosmos2/parsed-2.json'),'utf8'));
const L=q.of(9);a.equal(L.length,48);const fin=q.Z[9].final;a.equal(L[47],fin);a.equal(q.S[fin].name,'빅뱅');
const allClear=q.S.map((s,i)=>i);
// 장을 깨기 전엔 잠김, 빅뱅은 나머지 47맵 뒤
q.clear(allClear.filter(i=>i!==fin));a(!q.avail(L[0]));q.clear(allClear);q.save.clear.length=0;a(q.avail(L[0]));a(!q.avail(fin));
let rows=0;const types=new Set();
L.forEach((i,k)=>{const s=src[k],r=q.rules(i);a.equal(r.length,s.rows.length);
 r.forEach((x,j)=>{const o=s.rows[j];rows++;types.add(x.type);a.equal(x.type,o.type);a.equal(x.mag,o.mag);a.equal(x.count,o.count);a.equal(!!x.boss,!!o.boss);if(o.hp===100)a.equal(Math.round(x.at.t*30),o.first);else{a.equal(x.at.hp,o.hp);a.equal(Math.round((x.firstDelay||0)*30),o.first)}if(o.delay)a.deepEqual(x.delay.map(v=>Math.round(v*30)),o.delay);a(q.N[x.type]&&q.A[x.type]||q.N[x.type],x.type)});
});
q.save.clear.push(...L.slice(0,47));a(q.avail(fin));q.save.clear.length=0;
// 48맵을 실제로 시작해 40초 동안 돌린다
const seen=new Set();L.forEach((i,k)=>{if(i===fin)q.save.clear.push(...L.slice(0,47));q.start(i);const z=q.slot(),s=src[k];a.equal(z.zombieOf,i);a.equal(z.hp,s.hp);a.equal(z.maxEnemies,s.max);a.equal(z.allyLimit,s.limit);a.equal(z.originalWidth,s.width);a.equal(z.chapter,9);
 const g=q.g();g.running=true;g.paused=false;g.assetsLoading=false;for(let f=0;f<1200&&!g.ended;f++){q.up(1/30);for(const u of g.units)if(!u.ally){seen.add(u.type);a(Number.isFinite(u.hp)&&Number.isFinite(u.x),u.type)}}
 a(g.units.length||g.ended||(g.burrowingCount||0),'적이 안 나옴 '+z.name)});
q.save.clear.length=0;
// 첫 클리어 보상
q.start(L[0]);q.g().running=true;q.finish(true);a(q.save.clear.includes(L[0]));
// 새 적 4종의 능력을 실제 전투로 확인
q.clear(allClear);
function duel(id,gap,sec,tune){q.start(L[1]);const g=q.g();g.running=true;g.assetsLoading=false;g.tutorial=6;g.money=999999;g.spawnRules=[];g.units=[];q.add(id);q.add('red');const z=g.units.find(u=>!u.ally),x=g.units.find(u=>u.ally);x.stats={...x.stats,atk:0,speed:0,knockbacks:1};x.hp=x.max=x.stats.hp=1e9;z.x=40;x.x=z.x+gap;z.stats={...z.stats,speed:0,burrow:undefined};z.hp=z.max=1e7;tune?.(z,x,g);const log=[];let hp=x.hp;for(let f=0;f<sec*30;f++){x.x=z.x+gap;q.up(1/30);if(x.hp<hp){log.push([+(f/30).toFixed(2),Math.round(hp-x.hp)]);hp=x.hp}}return {z,x,g,log}}
{const r=duel('ariant',3,12);a.deepEqual(r.log.slice(0,3).map(v=>v[1]).map(v=>Math.round(v/r.log[0][1])),[1,1,1]);console.log('아리앤트',JSON.stringify(r.log.slice(0,4)));}
{let sl=0,wk=0;const r=duel('chibinel',11,8,(z,x)=>{});console.log('꼬마넬',JSON.stringify(r.log),'느리게',!!r.x.slowUntil,'공다',!!r.x.atkDownUntil);a(r.log.length>=1&&r.x.slowUntil&&r.x.atkDownUntil);const n=duel('chibinel',4,8);a.equal(n.log.length,0,'300 안쪽은 안 맞음')}
{const r=duel('piggicus',5,20);console.log('피기 타격',r.log.length);a(r.log.length>10)}
{const r=duel('angaburu',6,30);let far=0;const f=duel('angaburu',6,40,(z,x,g)=>{const y={...x,stats:{...x.stats}};q.add('green');const w=g.units.filter(u=>u.ally).at(-1);if(w===x)throw Error('둘째 아군 없음');if(w){w.stats={...w.stats,atk:0,speed:0,knockbacks:1};w.hp=w.max=1e9;w.emerging=false;Object.defineProperty(w,'x',{get:()=>z.x+20,set(){}});g.__w=w}});a(f.g.__w,'뒤 아군');far=1e9-f.g.__w.hp;a(far>0&&far%2600===0,'작은 열파 '+far);console.log('작은 열파 피해',far,'아귀가블 타격',r.log.length,JSON.stringify([...new Set(r.log.map(v=>v[1]))]));}
{q.start(L[1]);const g=q.g();g.running=true;g.tutorial=6;g.money=999999;g.spawnRules=[];g.units=[];q.add('ariant');q.add('red');const z=g.units.find(u=>!u.ally),x=g.units.find(u=>u.ally);x.stats={...x.stats,atk:0,speed:0};x.hp=x.max=1e9;let under=false;for(let f=0;f<240;f++){if(!z.burrowUsed)x.x=z.x+3;q.up(1/30);if(z.burrowUsed)under=true}a(under,'땅굴');console.log('아리앤트 땅굴',under)}
for(const id of ['ariant','chibinel','piggicus','angaburu'])a(types.has(id)&&q.O.includes(id)&&q.A[id].attack.length);
console.log('통과: 48맵',rows,'줄 원작과 같음, 적',types.size,'종, 40초 안에 실제로 나온 적',seen.size,'종');
if(process.argv[2])console.log([...types].join(' '));process.exit(0);

const a=require('assert'),fs=require('fs'),path=require('path');
const e=require('./full-harness.cjs')({extraSetup:"globalThis.__q={Z:ZOMBIE_CHAPTERS,M:ZOMBIE_OUTBREAK_ORIGINAL,S:STAGES,N:UNIT_NAMES,O:ENEMY_ORDER,A:NEW_ATLASES,rules:zombieRulesOf,avail:zombieAvailable,start:startOutbreak,save:zombieSave,of:zombieStagesOf,slot:()=>STAGES[ZOMBIE_SLOT],H:CODEX_UNUSED,col:isColossus,launch:(u,d)=>launchSurge(u,d),usurge:d=>updateSurges(d),names:zombieOutbreakStagesOf,sp:()=>STAGE_SPAWNS[ZOMBIE_SLOT],xp:stageXP,finish:w=>harnessRuntimeFinish(w),clear:c=>{cleared=c},resolve:(u,t,s)=>resolveAttack(u,t,s),add:addUnit,up:d=>update(d),g:()=>game,mag:()=>alienMagnification(),surges:[]};{const b=launchSurge;launchSurge=function(u,d){const h=(game.surges||[]).length,r=b.apply(this,arguments);for(const s of (game.surges||[]).slice(h))__q.surges.push([s.lo,s.hi,s.dmg,u.type]);return r}};"});
const q=globalThis.__q,src=JSON.parse(fs.readFileSync(path.join(__dirname,'../reference-sheets/zombie-cosmos2/parsed-3.json'),'utf8'));
const L=q.of(10);a.equal(L.length,48);const fin=q.Z[10].final;a.equal(L[47],fin);a.equal(q.S[fin].name,'빅뱅');
const allClear=q.S.map((s,i)=>i);
// 장을 깨기 전엔 잠김, 빅뱅은 나머지 47맵 뒤
q.clear(allClear.filter(i=>i!==fin));a(!q.avail(L[0]));q.clear(allClear);q.save.clear.length=0;a(q.avail(L[0]));a(!q.avail(fin));
let rows=0;const types=new Set();
L.forEach((i,k)=>{const s=src[k],r=q.rules(i);a.equal(r.length,s.rows.length);
 r.forEach((x,j)=>{const o=s.rows[j];rows++;types.add(x.type);a.equal(x.type,o.type);a.equal(x.mag,o.mag);a.equal(x.count,o.count);a.equal(!!x.boss,!!o.boss);if(o.hp===100)a.equal(Math.round(x.at.t*30),o.first);else{a.equal(x.at.hp,o.hp);a.equal(Math.round((x.firstDelay||0)*30),o.first)}if(o.delay)a.deepEqual(x.delay.map(v=>Math.round(v*30)),o.delay);a(q.N[x.type]&&q.A[x.type]||q.N[x.type],x.type)});
});
q.save.clear.push(...L.slice(0,47));a(q.avail(fin));q.save.clear.length=0;
// 48맵을 실제로 시작해 40초 동안 돌린다
const seen=new Set();L.forEach((i,k)=>{if(i===fin)q.save.clear.push(...L.slice(0,47));q.start(i);const z=q.slot(),s=src[k];a.equal(z.zombieOf,i);a.equal(z.hp,s.hp);a.equal(z.maxEnemies,s.max);a.equal(z.allyLimit,s.limit);a.equal(z.originalWidth,s.width);a.equal(z.chapter,10);
 const g=q.g();g.running=true;g.paused=false;g.assetsLoading=false;for(let f=0;f<1200&&!g.ended;f++){q.up(1/30);for(const u of g.units)if(!u.ally){seen.add(u.type);a(Number.isFinite(u.hp)&&Number.isFinite(u.x),u.type)}}
 a(g.units.length||g.ended||(g.burrowingCount||0),'적이 안 나옴 '+z.name)});
q.save.clear.length=0;
// 첫 클리어 보상
q.start(L[0]);q.g().running=true;q.finish(true);a(q.save.clear.includes(L[0]));
// 새 적 4종의 능력을 실제 전투로 확인
q.clear(allClear);
function duel(id,gap,sec,tune){q.start(L[1]);const g=q.g();g.running=true;g.assetsLoading=false;g.tutorial=6;g.money=999999;g.spawnRules=[];g.units=[];q.add(id);q.add('red');const z=g.units.find(u=>!u.ally),x=g.units.find(u=>u.ally);x.stats={...x.stats,atk:0,speed:0,knockbacks:1};x.hp=x.max=x.stats.hp=1e9;z.x=40;x.x=z.x+gap;z.stats={...z.stats,speed:0,burrow:undefined};z.hp=z.max=1e7;tune?.(z,x,g);const log=[];let hp=x.hp;for(let f=0;f<sec*30;f++){x.x=z.x+gap;q.up(1/30);if(x.hp<hp){log.push([+(f/30).toFixed(2),Math.round(hp-x.hp)]);hp=x.hp}}return {z,x,g,log}}
const near=(p,q,m)=>a(Math.abs(p-q)<1e-6*Math.max(1,Math.abs(q)),m+' '+p+' '+q);
{const r=duel('megabaabaa',4,8);const v=r.log.map(x=>x[1]);a(v.length>=6);a.equal(new Set(v).size,1);near(v[0],r.z.stats.atk/3,'3연타');console.log('메가 메에메에',JSON.stringify(r.log.slice(0,4)),'공격력',r.z.stats.atk);a(Math.abs(r.log[1][0]-r.log[0][0]-4/30)<.02,'간격')}
const E=e.units;a(q.col({type:'megabaabaa',ally:false}));a(!E.megabaabaa.trait);a(!E.commanderostromeda.starred);
{// 열파 카운터: 맞은 열파와 같은 자리·시간, 피해는 1타. 카운터 열파는 카운터를 부르지 않고, 열파 하나에 한 번
 const surge=(s,two)=>{const {z,x,g}=duel('megabaabaa',8,.1);g.surges=[];q.surges.length=0;z.hp=1e7;z.kbTime=0;q.launch(x,{...x.stats,atk:100,surge:s});const own=g.surges.filter(v=>v.ally).length;for(let f=0;f<90;f++)q.usurge(1/30);return{z,own,back:q.surges.filter(v=>v[3]==='megabaabaa'),mine:q.surges.filter(v=>v[3]!=='megabaabaa')}};
 const r=surge({start:5,end:11,dur:2,tick:2/3,mult:1});a.equal(r.back.length,1);near(r.back[0][2],r.z.stats.atk/3,'카운터 피해');near(r.back[0][1]-r.back[0][0],6,'카운터 폭');near(r.back[0][0],r.z.x+5,'카운터 자리');a(r.z.hp<1e7,'열파 피해는 그대로 받음');
 near(surge({start:5,end:11,dur:2/3,tick:2/3,mult:.2}).back[0][2],r.z.stats.atk/3*.2,'작은 열파');
 a.equal(surge({start:5,end:11,dur:2/3,tick:2/3,mult:1,counter:true}).back.length,0,'카운터에는 카운터 없음');
 a.equal(surge({start:20,end:30,dur:2/3,tick:2/3,mult:1}).back.length,0,'안 맞으면 없음');console.log('열파 카운터 확인')}
{const R=Math.random;let warped=0;Math.random=()=>.1;try{const r=duel('commanderostromeda',6,3,(z,x,g)=>{});warped=(r.g.warped||[]).length||r.x.warpEnd!==undefined}finally{Math.random=R}a(warped,'워프');Math.random=()=>.2;try{const r=duel('commanderostromeda',6,3);a(!(r.g.warped||[]).length&&r.x.warpEnd===undefined);a(r.log.length>=4);console.log('안드로메 타조 타격',r.log.length,JSON.stringify(r.log.slice(0,3)))}finally{Math.random=R}}
{const R=Math.random;Math.random=()=>.5;try{const r=duel('zdagshund',10,8);console.log('데스도그',JSON.stringify(r.log),'정지',!!r.x.freezeUntil);a(r.x.freezeUntil&&r.log.length>=1)}finally{Math.random=R}a(!q.H.includes('zdagshund')&&q.O.includes('zdagshund'))}
for(const id of ['megabaabaa','commanderostromeda'])a(types.has(id)&&q.O.includes(id)&&q.A[id].attack.length);a(types.has('zdagshund'));
console.log('통과: 48맵',rows,'줄 원작과 같음, 적',types.size,'종, 40초 안에 실제로 나온 적',seen.size,'종');
if(process.argv[2])console.log([...types].join(' '));process.exit(0);

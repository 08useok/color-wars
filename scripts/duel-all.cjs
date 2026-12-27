// 1대1 시험(전체판): 맵에 나오는 모든 적을 체력×공격력이 낮은 순서로 줄 세우고(사용자 2026-12-27), 아군이 한 명씩 싸운다.
// 옛 enemy-duel.cjs·ally-gauntlet.cjs(2026-10-22, 149종·메탈 제외)와 전투 방식은 같고, 메탈과 그 뒤에 나온 적까지 넣는다.
// 아군은 이길 때마다 체력이 가득 찬다(사용자 2026-12-27). 판마다 독립이라 지더라도 끝까지 싸워 총 승수도 센다.
// 메탈 적은 메탈 킬러·크리티컬·공격 간격 1초 이하·전속성 밀치기 중 하나가 있는 아군만 따로 싸운다(사용자 2026-12-27). 본 순위에는 메탈을 넣지 않는다.
// 조건: 아군 Lv.30, 낼 수 있는 가장 높은 진, 본능·보물·콤보 없음. 적은 1배율(에일 배율 고정). 90초 안에 서로 못 죽이면 '무승부'이고 연승은 끊지 않는다.
// 10명씩 줄 세운 결과와 아군 10명 팀은 scripts/duel-teams.cjs가 이 결과로 계산한다.
// 사용: node scripts/duel-all.cjs [--smoke]  → docs/simulations/duel-all-2026-12-27.json
const fs=require('fs'),path=require('path'),os=require('os'),{Worker,isMainThread,parentPort}=require('worker_threads'),ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'docs/simulations/duel-all-2026-12-27.json'),MAX=90;
function load(){
 const e=require('./full-harness.cjs')({extraSetup:`alienMagnification=()=>1;trueFormOpen=()=>true;activeAllyCombos=()=>[];globalThis.__d={N:UNIT_NAMES,A:ALLIES,T:TRUE_NAME,S:STAGE_SPAWNS,G:STAGES,draw:u=>drawUnit(u)};`}),D=globalThis.__d;delete globalThis.__d;
 e.setProfile({level:30,trueForms:D.A.filter(t=>D.T[t])});e.setCleared([]);
 const used=new Set();D.G.forEach((s,i)=>{for(const r of D.S[i]||[])used.add(r.type);});
 const enemies=[...used].filter(t=>e.units[t]&&!D.A.includes(t)&&t!=='dogebase'),allies=D.A.filter(t=>e.unitStats(t));
 let seed=1;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const metal=t=>{const s=e.units[t];return s.trait==='metal'||!!s.traits?.includes('metal');},metalWhy=t=>{const s=e.unitStats(t);return [s.metalKiller>0&&'메탈 킬러 '+Math.round(s.metalKiller*100)+'%',s.critChance>0&&'크리티컬 '+Math.round(s.critChance*100)+'%',s.interval<=1&&'빠른 공격 '+(+s.interval.toFixed(2))+'초',s.blowChance>0&&!s.blowVs&&!s.blowNot&&'전속성 밀치기 '+Math.round(s.blowChance*100)+'%'].filter(Boolean).join(', ');};
 const fight=(foe,mine,n)=>{seed=n+1;e.reset();const g=e.getGame();g.running=true;g.tutorial=6;g.money=0;g.spawnRules=[];e.addUnit(foe);
  const a=g.units.find(u=>!u.ally&&u.type===foe),s=e.unitStats(mine),b={type:mine,ally:true,boss:false,stats:s,hp:s.hp,max:s.hp,x:70,emerging:false,atkCd:0,kb:0,animTime:0,attackTime:0,hurtTime:0,kbTime:0,flashTime:0};
  g.units.push(b);D.draw(b);a.x=30;a.emerging=false;let f=0;
  // 쓰러진 좀비가 부활을 기다리는 동안은 끝난 게 아니다
  const alive=u=>u.hp>0||u.reviveAt!==undefined;while(f<30*MAX&&alive(a)&&alive(b)){e.update(1/30);f++;}
  // 한 번 공격하고 사라지는 적은 버텨 낸 아군이 이긴 것이다(사용자 2026-12-28). 남은 열파까지 버텨야 하므로 사라진 뒤에도 시간을 끝까지 돌린다. 아군이 사라진 판은 그대로 무승부.
  const gone=u=>u.hp>0&&!g.units.includes(u)&&!u.burrowing,x=alive(a)&&!(gone(a)&&!gone(b)&&alive(b)),y=alive(b);return {r:x&&!y?-1:y&&!x?1:0,sec:+(f/30).toFixed(1),foeHp:Math.max(0,a.hp)/a.max,myHp:Math.max(0,b.hp)/b.max};};
 return {e,D,enemies,allies,fight,metal,metalWhy};
}
if(!isMainThread){const g=load();parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(([n,a,b])=>{try{return [n,g.fight(a,b,n)];}catch(x){return [n,{error:a+' vs '+b+' '+String(x.stack||x).slice(0,400)}];}})));}
else (async()=>{
 const g=load(),smoke=process.argv.includes('--smoke'),E=smoke?g.enemies.filter((_,i)=>i%20===0):g.enemies,A=smoke?g.allies.filter((_,i)=>i%30===0):g.allies,jobs=[];
 for(const b of A)for(const a of E)if(!g.metal(a)||g.metalWhy(b))jobs.push([jobs.length,a,b]);
 console.log('적',E.length,'아군',A.length,'판',jobs.length);const res=[],T=Date.now();let next=0,errors=[];
 const ws=Array.from({length:smoke?3:Math.max(2,os.cpus().length-4)},()=>new Worker(__filename));
 await Promise.all(ws.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+40);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.removeAllListeners('error');w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const [n,r]of rows){res[n]=r;if(r.error)errors.push(r.error);}}}));ws.forEach(w=>w.terminate());
 if(errors.length){console.log('오류',errors.length,errors.slice(0,5).join('\n'));process.exit(1);}
 // 능력치는 전투에 실제로 쓰는 값(1배율). 순위 1이 가장 세다.
 const enemies=E.map(id=>{const s=g.e.unitStats(id);return {id,name:g.D.N[id],hp:s.hp,atk:s.atk,power:s.hp*s.atk,metal:g.metal(id)};}).sort((x,y)=>y.power-x.power||y.hp-x.hp);enemies.forEach((r,i)=>r.rank=i+1);
 const by=new Map();for(const [n,a,b]of jobs)by.set(b+'|'+a,res[n]);
 const allies=A.map(id=>{let streak=0,stop=null,wins=0,draws=0;const lost=[],drawn=[];const m={why:g.metalWhy(id),won:[],drawn:[],lost:[]};for(const r of [...enemies].reverse()){if(r.metal){const x=by.get(id+'|'+r.id);if(x)m[x.r>0?'won':x.r<0?'lost':'drawn'].push(r.id);continue;}const x=by.get(id+'|'+r.id);if(x.r>0){wins++;if(!stop)streak++;}else if(x.r<0){lost.push(r.id);stop??={name:r.name,rank:r.rank};}else{draws++;drawn.push(r.id);}}
  const s=g.e.unitStats(id);return {id,name:g.D.N[id]+' '+(s.trueForm?3:s.evolved?2:1)+'진',grade:g.e.gradeOf(id),wins,draws,losses:lost.length,streak,stop,lost,drawn,...(m.why?{metal:m}:{})};}).sort((x,y)=>y.wins-x.wins||y.draws-x.draws||y.streak-x.streak);
 if(!smoke||process.env.SMOKE_OUT)fs.writeFileSync(smoke?process.env.SMOKE_OUT:OUT,JSON.stringify({date:'2026-12-27',enemies,allies},null,1));
 console.log((Date.now()-T)/1000|0,'초');console.log('적 상위',enemies.slice(0,15).map(r=>r.rank+' '+r.name+'('+r.hp+'×'+r.atk+')').join(', '));console.log('적 하위',enemies.slice(-5).map(r=>r.name).join(', '));
 allies.slice(0,30).forEach((o,i)=>console.log(i+1,o.name,o.grade,'승',o.wins,'무',o.draws,'패',o.losses,'연승',o.streak,o.stop?'→ '+o.stop.name+'('+o.stop.rank+'위)':'끝까지'));console.log('아군 하위',allies.slice(-5).map(o=>o.name+' '+o.wins).join(', '));process.exit(0);
})();

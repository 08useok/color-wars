// 메탈 1대1에 물 대포와 대포 충전 콤보(다크 라일락+실버, -15초)를 모두에게 똑같이 넣은 결과(사용자 2026-12-28). 대포 없는 결과(duel-all)와 나란히 둔다.
// 대포는 빈 상태로 시작해 최대 강화·보물 기준 50-15=35초마다 차고, 메탈이 범위에 들면 바로 쏜다. 나머지 조건은 duel-all.cjs와 같다.
// 사용: node scripts/duel-metal-cannon.cjs  → docs/simulations/duel-metal-cannon-2026-12-28.json
const fs=require('fs'),path=require('path'),{Worker,isMainThread,parentPort}=require('worker_threads'),ROOT=path.resolve(__dirname,'..'),MAX=90,CHARGE=35;
function load(){
 const e=require('./full-harness.cjs')({extraSetup:`alienMagnification=()=>1;trueFormOpen=()=>true;activeAllyCombos=()=>[];cannonChargeTime=()=>${CHARGE};globalThis.__d={N:UNIT_NAMES,A:ALLIES,T:TRUE_NAME,S:STAGE_SPAWNS,G:STAGES,draw:u=>drawUnit(u),equip:k=>equippedCannon=k,shoot:()=>cannonReady()&&cannonTargets().length>0&&fireCannon()};`}),D=globalThis.__d;delete globalThis.__d;
 e.setProfile({level:30,trueForms:D.A.filter(t=>D.T[t])});e.setCleared([]);
 const used=new Set();D.G.forEach((s,i)=>{for(const r of D.S[i]||[])used.add(r.type);});
 const enemies=[...used].filter(t=>{const s=e.units[t];return s&&!D.A.includes(t)&&(s.trait==='metal'||s.traits?.includes('metal'));});
 let seed=1;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 const why=t=>{const s=e.unitStats(t);return !!s&&(s.metalKiller>0||s.critChance>0||s.interval<=1||s.blowChance>0&&!s.blowVs&&!s.blowNot);};
 const fight=(foe,mine,n,cannon)=>{seed=n+1;D.equip(cannon?'water':'basic');e.reset();const g=e.getGame();g.running=true;g.tutorial=6;g.money=0;g.spawnRules=[];g.assetsLoading=false;e.addUnit(foe);
  const a=g.units.find(u=>!u.ally&&u.type===foe),s=e.unitStats(mine),b={type:mine,ally:true,boss:false,stats:s,hp:s.hp,max:s.hp,x:70,emerging:false,atkCd:0,kb:0,animTime:0,attackTime:0,hurtTime:0,kbTime:0,flashTime:0};
  g.units.push(b);D.draw(b);a.x=30;a.emerging=false;let f=0,shots=0;const alive=u=>u.hp>0||u.reviveAt!==undefined;
  while(f<30*MAX&&alive(a)&&alive(b)&&!g.ended){e.update(1/30);if(cannon&&alive(a)&&D.shoot())shots++;f++;}
  const x=alive(a),y=alive(b);return {r:x&&!y?-1:y&&!x?1:0,sec:+(f/30).toFixed(1),foeHp:Math.max(0,a.hp)/a.max,shots};};
 return {e,D,enemies,allies:D.A.filter(why),fight};
}
if(!isMainThread){const g=load();parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(([n,a,b,s,c])=>{try{return [n,g.fight(a,b,s,c)];}catch(x){return [n,{error:a+' '+b+' '+String(x.stack).slice(0,300)}];}})));}
else (async()=>{
 const g=load(),jobs=[];g.allies.forEach((b,i)=>g.enemies.forEach((a,j)=>{for(let k=0;k<3;k++)for(const c of [0,1])jobs.push([jobs.length,a,b,i*1000+j*10+k,c]);}));
 const T=Date.now(),res=[];let next=0;const ws=Array.from({length:4},()=>new Worker(__filename));
 await Promise.all(ws.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+30);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.removeAllListeners('error');w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const [n,r]of rows){if(r.error)throw Error(r.error);res[n]=r;}}}));ws.forEach(w=>w.terminate());
 const by={};jobs.forEach(([n,a,b,,c])=>((by[b]??={})[a]??=[[],[]])[c].push(res[n]));
 const sum=(b,c)=>{let w=0,d=0,l=0;for(const a of g.enemies){const v=by[b][a][c].reduce((s,x)=>s+x.r,0);v>=2?w++:v<=-2?l++:d++;}return {w,d,l};};
 const rows=g.allies.map(id=>({id,name:g.D.N[id],grade:g.e.gradeOf(id),without:sum(id,0),withCannon:sum(id,1),foes:Object.fromEntries(g.enemies.map(a=>[g.D.N[a],by[id][a].map(v=>v.map(x=>x.r+'@'+x.sec))]))})).sort((x,y)=>y.withCannon.w-x.withCannon.w||y.without.w-x.without.w);
 fs.writeFileSync(path.join(ROOT,'docs/simulations/duel-metal-cannon-2026-12-28.json'),JSON.stringify({date:'2026-12-28',charge:CHARGE,note:'적마다 3판, 합이 2 이상이면 승, -2 이하이면 패, 나머지는 무',rows},null,1));
 console.log('메탈',g.enemies.length,'아군',rows.length,'판',jobs.length,(Date.now()-T)/1000|0,'초','평균 발사',(res.reduce((s,r)=>s+r.shots,0)/jobs.length*2).toFixed(2));
 rows.forEach((r,i)=>console.log(i+1,r.name,r.grade,'대포 없이',r.without.w+'/'+r.without.d+'/'+r.without.l,'→ 물 대포',r.withCannon.w+'/'+r.withCannon.d+'/'+r.withCannon.l));
 for(const a of g.enemies)console.log(g.D.N[a],'이긴 아군',...[0,1].map(c=>rows.filter(r=>by[r.id][a][c].reduce((s,x)=>s+x.r,0)>=2).length));
 process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});

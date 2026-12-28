// 속성별 1대1(사용자 2026-12-28): 배율 없이 천사·좀비 적과 한 명씩 싸운다. 좀비는 버로우와 부활을 끈다. 게임 파일은 바꾸지 않는다.
// 조건은 duel-all.cjs와 같다(아군 Lv.30, 가장 높은 진, 본능·보물 강화·콤보 없음, 90초, 매번 풀피). 적마다 시드 3개로 싸워 두 번 이상 이기면 승.
// 동점은 남긴 체력과 준 피해로 가른다. 사용: node scripts/duel-traits.cjs → docs/simulations/duel-traits-2026-12-28.json, docs/티어표/10.3-천사-좀비-1대1-2026-12-28.md
const fs=require('fs'),path=require('path'),os=require('os'),{Worker,isMainThread,parentPort}=require('worker_threads'),ROOT=path.resolve(__dirname,'..'),MAX=90;
const has=(s,t)=>s.trait===t||!!s.traits?.includes(t),isZombie=s=>has(s,'zombie');
function load(){
 const e=require('./full-harness.cjs')({extraSetup:`alienMagnification=()=>1;trueFormOpen=()=>true;activeAllyCombos=()=>[];globalThis.__d={N:UNIT_NAMES,A:ALLIES,T:TRUE_NAME,S:STAGE_SPAWNS,G:STAGES,draw:u=>drawUnit(u)};`}),D=globalThis.__d;delete globalThis.__d;
 e.setProfile({level:30,trueForms:D.A.filter(t=>D.T[t])});e.setCleared([]);
 const used=new Set();D.G.forEach((s,i)=>{for(const r of D.S[i]||[])used.add(r.type);});
 const enemies=[...used].filter(t=>e.units[t]&&!D.A.includes(t)&&t!=='dogebase'),allies=D.A.filter(t=>e.unitStats(t));
 let seed=1;Math.random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(const t of enemies)if(isZombie(e.units[t])){delete e.units[t].burrow;e.units[t].reviveCount=0;}// 지우면 기본값 1번 부활이라 0으로 정한다
 const metal=t=>{const s=e.units[t];return s.trait==='metal'||!!s.traits?.includes('metal');},metalWhy=t=>{const s=e.unitStats(t);return [s.metalKiller>0&&'메탈 킬러 '+Math.round(s.metalKiller*100)+'%',s.critChance>0&&'크리티컬 '+Math.round(s.critChance*100)+'%',s.interval<=1&&'빠른 공격 '+(+s.interval.toFixed(2))+'초',s.blowChance>0&&!s.blowVs&&!s.blowNot&&'전속성 밀치기 '+Math.round(s.blowChance*100)+'%'].filter(Boolean).join(', ');};
 const fight=(foe,mine,n)=>{seed=n+1;e.reset();const g=e.getGame();g.running=true;g.tutorial=6;g.money=0;g.spawnRules=[];e.addUnit(foe);
  const a=g.units.find(u=>!u.ally&&u.type===foe),s=e.unitStats(mine),b={type:mine,ally:true,boss:false,stats:s,hp:s.hp,max:s.hp,x:70,emerging:false,atkCd:0,kb:0,animTime:0,attackTime:0,hurtTime:0,kbTime:0,flashTime:0};
  g.units.push(b);D.draw(b);a.x=30;a.emerging=false;let f=0;
  // 쓰러진 좀비가 부활을 기다리는 동안은 끝난 게 아니다
  const alive=u=>u.hp>0||u.reviveAt!==undefined;while(f<30*MAX&&alive(a)&&alive(b)){e.update(1/30);f++;}
  // 한 번 공격하고 사라지는 적은 버텨 낸 아군이 이긴 것이다(사용자 2026-12-28). 남은 열파까지 버텨야 하므로 사라진 뒤에도 시간을 끝까지 돌린다. 아군이 사라진 판은 그대로 무승부.
  const gone=u=>u.hp>0&&!g.units.includes(u)&&!u.burrowing,x=alive(a)&&!(gone(a)&&!gone(b)&&alive(b)),y=alive(b);return {rev:a.revivesUsed||0,bur:a.burrowUsed||0,r:x&&!y?-1:y&&!x?1:0,sec:+(f/30).toFixed(1),foeHp:Math.max(0,a.hp)/a.max,myHp:Math.max(0,b.hp)/b.max};};
 return {e,D,enemies,allies,fight,metal,metalWhy};
}
if(!isMainThread){const g=load();parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(([n,a,b])=>{try{return [n,g.fight(a,b,n)];}catch(x){return [n,{error:a+' vs '+b+' '+String(x.stack||x).slice(0,400)}];}})));}
else (async()=>{
 const g=load(),G={basic:'기본',ex:'EX',rare:'레어',sr:'슈퍼레어',uber:'울슈레'},pick=t=>g.enemies.filter(x=>has(g.e.units[x],t)&&!g.metal(x)),sets={angel:pick('angel'),zombie:pick('zombie')},all=[...new Set([...sets.angel,...sets.zombie])],jobs=[];
 for(const b of g.allies)for(const a of all)for(let k=0;k<3;k++)jobs.push([jobs.length,a,b]);
 const res=[],T=Date.now();let next=0;const ws=Array.from({length:Math.max(2,os.cpus().length-6)},()=>new Worker(__filename));
 await Promise.all(ws.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+40);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.removeAllListeners('error');w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const [n,r]of rows){if(r.error)throw Error(r.error);res[n]=r;}}}));ws.forEach(w=>w.terminate());
 if(res.some(r=>r.rev||r.bur))throw Error('부활하거나 땅굴을 판 좀비가 있음');
 const by={};for(const [n,a,b]of jobs)((by[b]??={})[a]??=[]).push(res[n]);
 const out={date:'2026-12-28',note:'배율 없음, 좀비 버로우·부활 없음, 적마다 3판'};let md='# 천사·좀비 1대1 순위 · 2026-12-28\n\n배율 없이 적 한 명과 아군 한 명이 싸운다. 좀비는 버로우와 부활을 껐다. 아군 Lv.30, 가장 높은 진, 본능·콤보 없음. 90초 안에 안 끝나면 무승부.\n';
 for(const [t,ko]of [['angel','천사'],['zombie','좀비']]){
  const S=sets[t],rows=g.allies.map(id=>{let w=0,d=0,l=0,m=0;const beat=[];for(const a of S){const x=by[id][a],v=x.reduce((s,r)=>s+r.r,0);if(v>=2){w++;beat.push(a);}else if(v<=-2)l++;else d++;m+=x.reduce((s,r)=>s+(1-r.foeHp)+r.myHp,0)/3;}const s=g.e.unitStats(id);return {id,name:g.D.N[id]+' '+(s.trueForm?3:s.evolved?2:1)+'진',grade:g.e.gradeOf(id),w,d,l,margin:m/S.length,beat};}).sort((x,y)=>y.w-x.w||x.l-y.l||y.margin-x.margin);
  const foes=S.map(a=>[g.D.N[a],rows.filter(r=>r.beat.includes(a)).length,rows.filter(r=>by[r.id][a].reduce((s,x)=>s+x.r,0)<=-2).length]).sort((x,y)=>x[1]-y[1]);
  out[t]={enemies:foes.map(([name,won,lost])=>({name,won,lost})),rows};
  md+=`\n## ${ko} (${S.length}종)\n\n|순위|아군|희귀도|승|무|패|\n|---:|---|---|---:|---:|---:|\n`;rows.forEach((r,i)=>md+=`|${i+1}|${r.name}|${G[r.grade]}|${r.w}|${r.d}|${r.l}|\n`);
  md+='\n|적|이긴 아군|진 아군|\n|---|---:|---:|\n';for(const f of foes)md+=`|${f.join('|')}|\n`;
  console.log('\n'+ko,S.length+'종');rows.slice(0,14).forEach((r,i)=>console.log(i+1,r.name,G[r.grade],r.w+'/'+r.d+'/'+r.l));console.log('하위',rows.slice(-5).map(r=>r.name+' '+r.w).join(', '));console.log('어려운 적',foes.slice(0,8).map(f=>f[0]+' '+f[1]+'승').join(', '));console.log('서로 다른 승수',new Set(rows.map(r=>r.w)).size,'승수 최대·중간·최소',rows[0].w,rows[rows.length>>1].w,rows.at(-1).w);
  for(const k of Object.keys(G))console.log(' ',G[k],rows.filter(r=>r.grade===k).slice(0,4).map(r=>r.name+' '+r.w).join(', '));
 }
 fs.writeFileSync(path.join(ROOT,'docs/simulations/duel-traits-2026-12-28.json'),JSON.stringify(out,null,1));fs.writeFileSync(path.join(ROOT,'docs/티어표/10.3-천사-좀비-1대1-2026-12-28.md'),md);
 console.log(jobs.length,'판',(Date.now()-T)/1000|0,'초');process.exit(0);
})().catch(x=>{console.error(x);process.exit(1);});

// 전원 티어 재측정(10.3): 12-21 원작 전투 규칙 변경 뒤의 규칙으로 모든 형태를 처음부터 잰다. 조건은 9.2와 같다
// (Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·11맵·시드 3개·auto/smart2 중 유리한 쪽). 악마 맵은 점수에 넣지 않고 따로 잰다.
// 시작할 때의 게임 파일을 work/tier103-full/runtime에 복사해 재므로 도중에 게임을 고쳐도 섞이지 않는다. 멈추면 같은 명령으로 이어서 잰다.
// 사용: node scripts/measure-tier103-full.cjs → docs/simulations/tier103-full-2026-12-28.json (표는 report-tier103.cjs)
const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict'),{Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'work/tier103-full'),RUNTIME=path.join(OUT,'runtime'),SAVE=path.join(OUT,'results.json'),SUPPORT=['benchred','benchyellow','benchblue','benchpurple'],SEEDS=[1,2,3],POLICIES=['auto','smart2'],DATE='2026-12-28';
const AKU=[['devilwan',400,5,12,5],['guiltypeng',400,15,5,12],['akkuma',300,40,1,40]].map(([type,mag,t,count,d])=>({type,mag,at:{t},count,delay:[d,d]}));
const profile=(e,h,j)=>{for(const id in h.spec)for(const k in h.spec[id])h.talents[id][k]=0;if(j.talents)for(const [k,[max]]of Object.entries(h.spec[j.unit]))h.talents[j.unit][k]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:j.form===3?[j.unit]:[],forms:j.form===1?{[j.unit]:1}:{}});};
if(!isMainThread){
 const{engine:e,hooks:h}=require(path.join(workerData,'scripts/tier-attack-engine.cjs'))(workerData),anc=h.maps.find(m=>m.id==='ancient'),keep=[...anc.rules];
 parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(j=>{try{anc.rules.splice(0,anc.rules.length,...(j.map==='aku'?AKU:keep));profile(e,h,j);const r=e.simulate(j.map==='aku'?anc.i:h.maps.find(m=>m.id===j.map).i,1,j.unit?[...SUPPORT,j.unit]:SUPPORT,j.seed,300,j.policy);return {n:j.n,win:r.win,seconds:r.seconds,enemyHp:r.enemyHp};}catch(x){return {n:j.n,error:String(x.stack||x)};}})));
}else main().catch(x=>{console.error(x);process.exit(1);});
async function main(){
 const make=require('./full-harness.cjs'),resume=fs.existsSync(SAVE);
 if(!resume)for(const f of ['game.js',...make.DEFAULT_ADDONS,'scripts/full-harness.cjs','scripts/tier-attack-engine.cjs']){const t=path.join(RUNTIME,f);fs.mkdirSync(path.dirname(t),{recursive:true});fs.copyFileSync(path.join(ROOT,f),t);}
 const {engine:e,hooks:h}=require(path.join(RUNTIME,'scripts/tier-attack-engine.cjs'))(RUNTIME),maps=h.maps.map(m=>m.id);assert.equal(maps.length,11);
 const forms=[],put=(id,form,talents)=>{profile(e,h,{unit:id,form,talents});const s=e.unitStats(id);if(form===3&&!s.trueForm||form===2&&!s.evolved)return;forms.push({key:id+':'+form+(talents?':talents':''),id,form,talents:!!talents,name:e.names[id]+' '+form+'진'+(talents?' (풀본능)':''),grade:e.gradeOf(id),stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),displayCost:s.cost,cooldown:s.cooldown,interval:s.interval}});};
 for(const id of e.roster.filter(i=>!i.startsWith('bench')))for(const form of [1,2,3])put(id,form);
 for(const id in h.spec)put(id,3,true);
 const jobs=[],refs=new Map(),all=[...maps,'aku'];
 for(const map of all)for(const c of [null,...forms])for(const seed of SEEDS)for(const policy of POLICIES){refs.set([map,c?.key||'base',seed,policy].join('|'),jobs.length);jobs.push({n:jobs.length,map,seed,policy,unit:c?.id,form:c?.form,talents:!!c?.talents});}
 const results=Array(jobs.length);if(resume){const old=JSON.parse(fs.readFileSync(SAVE));assert.equal(old.total,jobs.length,'전투 목록이 달라 이어서 잴 수 없음');old.results.forEach((r,n)=>{if(r)results[n]={n,win:!!r[0],seconds:r[1],enemyHp:r[2]};});}
 const todo=jobs.filter(j=>!results[j.n]),keep=()=>{fs.writeFileSync(SAVE+'.tmp',JSON.stringify({total:jobs.length,results:Array.from(results,r=>r?[+r.win,r.seconds,r.enemyHp]:0)}));fs.renameSync(SAVE+'.tmp',SAVE);};keep();
 console.log('형태',forms.length,'전투',jobs.length,'남은 전투',todo.length);const T=Date.now();let next=0,done=0;
 const workers=Array.from({length:Math.max(2,os.cpus().length-4)},()=>new Worker(__filename,{workerData:RUNTIME}));
 await Promise.all(workers.map(async w=>{while(next<todo.length){const batch=todo.slice(next,next+8);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.removeAllListeners('error');w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const r of rows){if(r.error)throw Error(r.error);results[r.n]=r;if(++done%2000===0){keep();const m=(Date.now()-T)/6e4;console.log(done+'/'+todo.length,m.toFixed(1)+'분','남은 시간 약',(m*(todo.length-done)/done).toFixed(0)+'분');}}}}));
 keep();await Promise.all(workers.map(w=>w.terminate()));
 const metric=r=>r.win?2-r.seconds/300:0,mean=a=>a.reduce((x,y)=>x+y,0)/a.length,best=(map,key,seed)=>POLICIES.map(p=>results[refs.get([map,key,seed,p].join('|'))]).reduce((a,b)=>metric(b)>metric(a)?b:a);
 const gain={},pct=(pool,g)=>(pool.filter(v=>v<g-1e-9).length+pool.filter(v=>Math.abs(v-g)<=1e-9).length/2)/pool.length;
 for(const m of all){gain[m]={};for(const c of forms)gain[m][c.key]=mean(SEEDS.map(s=>metric(best(m,c.key,s))-metric(best(m,'base',s))));}
 const pools=Object.fromEntries(maps.map(m=>[m,Object.values(gain[m])])),akuPool=Object.values(gain.aku);
 const rows=forms.map(c=>{const per=Object.fromEntries(maps.map(m=>[m,pct(pools[m],gain[m][c.key])])),runs=maps.flatMap(m=>SEEDS.map(s=>best(m,c.key,s))),w=runs.filter(r=>r.win);return {...c,per,score:mean(Object.values(per)),wins:w.length,conditions:33,meanWinSeconds:w.length?mean(w.map(r=>r.seconds)):300,akuRank:1+akuPool.filter(g=>g>gain.aku[c.key]+1e-9).length,akuSeconds:mean(SEEDS.map(s=>best('aku',c.key,s).seconds))};}).sort((a,b)=>b.score-a.score);
 rows.forEach(r=>r.rank=1+rows.filter(x=>x.score>r.score+1e-12).length);
 const base=Object.fromEntries(all.map(m=>[m,SEEDS.map(s=>{const r=best(m,'base',s);return (r.win?'승 ':'패 ')+Math.round(r.seconds);})]));
 fs.writeFileSync(path.join(ROOT,'docs/simulations/tier103-full-'+DATE+'.json'),JSON.stringify({date:DATE,conditions:{level:30,treasures:'complete',income:'MAX',combos:'disabled',maps,seeds:SEEDS,policies:POLICIES,limit:300,battles:jobs.length},baseline:base,rows},null,1));
 console.log('기준덱',JSON.stringify(base));for(const r of rows.slice(0,25))console.log(r.rank,r.name,r.score.toFixed(4),r.wins+'/33');process.exit(0);
}

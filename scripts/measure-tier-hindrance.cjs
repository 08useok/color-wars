// 방해 시험 티어 측정: 열파·밀치기·느리게·정지·저주·공격력 다운·워프·독 (scripts/tier-hindrance-arenas.cjs).
// 조건은 기존 11맵 측정과 같다(Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·시드 3개·auto/smart2 중 유리한 쪽).
// 전체: node scripts/measure-tier-hindrance.cjs → docs/simulations/tier-hindrance-2026-12-27.json
// 일부: node scripts/measure-tier-hindrance.cjs --only jade:2,peach:3:talents (전체 결과와 비교해 화면에만 출력)
// 시험 추가: node scripts/measure-tier-hindrance.cjs --add weaken,warp,poison (저장된 결과에 그 시험만 재서 합친다)
// INJECT=<파일.cjs>: 기획 중인 수치를 임시로 씌운다(--only와 함께).
const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict'),{Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'docs/simulations/tier-hindrance-2026-12-27.json'),SUPPORT=['benchred','benchyellow','benchblue','benchpurple'],SEEDS=[1,2,3],POLICIES=['auto','smart2'];
const load=dir=>{const g=require(path.join(dir,'scripts/tier-attack-engine.cjs'))(dir),H=require(path.join(dir,'scripts/tier-hindrance-arenas.cjs'))(g);if(process.env.INJECT)require(path.resolve(process.env.INJECT))(g);return {...g,H};};
const profile=({engine:e,hooks:h},j)=>{for(const id in h.spec)for(const k in h.spec[id])h.talents[id][k]=0;if(j.talents)for(const [k,[max]]of Object.entries(h.spec[j.id]))h.talents[j.id][k]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:j.form===3?[j.id]:[],forms:j.form===1?{[j.id]:1}:{}});};
if(!isMainThread){const g=load(workerData);parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(j=>{try{profile(g,j);const r=g.H.run(g.hooks.maps.find(m=>m.id===j.map),i=>g.engine.simulate(i,1,j.id?[...SUPPORT,j.id]:SUPPORT,j.seed,300,j.policy));return {n:j.n,win:r.win,seconds:r.seconds};}catch(x){return {n:j.n,error:String(x.stack||x)};}})));}
else main().catch(x=>{console.error(x);process.exit(1);});
async function main(){
 // 도는 동안 게임 파일이 바뀌어도 결과가 섞이지 않게 사본에서 잰다.
 const make=require('./full-harness.cjs'),run=fs.mkdtempSync(path.join(os.tmpdir(),'tier-hindrance-'));
 for(const f of ['game.js',...make.DEFAULT_ADDONS,'scripts/full-harness.cjs','scripts/tier-attack-engine.cjs','scripts/tier-hindrance-arenas.cjs']){const t=path.join(run,f);fs.mkdirSync(path.dirname(t),{recursive:true});fs.copyFileSync(path.join(ROOT,f),t);}
 const g=load(run),{engine:e,hooks:h}=g,add=process.argv.includes('--add')?process.argv[process.argv.indexOf('--add')+1].split(','):null,maps=g.H.added.map(m=>m.id).filter(m=>!add||add.includes(m)),names=Object.fromEntries(g.H.added.map(m=>[m.id,m.name.replace('티어 시험 · ','')]));
 const only=process.argv.includes('--only')?process.argv[process.argv.indexOf('--only')+1].split(','):null,forms=[];
 for(const id of e.roster.filter(i=>!i.startsWith('bench')))for(const [form,talents]of [[1],[2],[3],[3,true]]){
  if(talents&&!h.spec[id])continue;const c={key:id+':'+form+(talents?':talents':''),id,form,talents:!!talents};profile(g,c);const s=e.unitStats(id);
  if(form===3&&!s.trueForm||form===2&&!s.evolved)continue;forms.push({...c,name:e.names[id]+' '+form+'진'+(talents?' (풀본능)':''),grade:e.gradeOf(id)});}
 const picked=only?only.map(k=>{const c=forms.find(f=>f.key===k);assert(c,'없는 형태 '+k);return c;}):forms;
 const jobs=[],refs=new Map();for(const map of maps)for(const c of [null,...picked])for(const seed of SEEDS)for(const policy of POLICIES){refs.set([map,c?.key||'base',seed,policy].join('|'),jobs.length);jobs.push({n:jobs.length,map,seed,policy,id:c?.id,form:c?.form,talents:!!c?.talents});}
 console.log('형태',picked.length,'전투',jobs.length);const results=[],workers=Array.from({length:Math.max(2,os.cpus().length-4)},()=>new Worker(__filename,{workerData:run}));let next=0,done=0;
 await Promise.all(workers.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+8);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.removeAllListeners('error');w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const r of rows){if(r.error)throw Error(r.error);results[r.n]=r;if(++done%2000===0)console.log(done+'/'+jobs.length);}}}));
 await Promise.all(workers.map(w=>w.terminate()));fs.rmSync(run,{recursive:true,force:true});
 const metric=r=>r.win?2-r.seconds/300:0,mean=a=>a.reduce((x,y)=>x+y,0)/a.length,best=(m,k,s)=>POLICIES.map(p=>results[refs.get([m,k,s,p].join('|'))]).reduce((a,b)=>metric(b)>metric(a)?b:a);
 const gain=(m,k)=>mean(SEEDS.map(s=>metric(best(m,k,s))-metric(best(m,'base',s)))),pct=(pool,x)=>(pool.filter(v=>v<x-1e-9).length+pool.filter(v=>Math.abs(v-x)<=1e-9).length/2)/pool.length;
 const saved=(only||add)&&JSON.parse(fs.readFileSync(OUT,'utf8')),raw=picked.map(c=>({...c,gain:Object.fromEntries(maps.map(m=>[m,gain(m,c.key)])),wins:Object.fromEntries(maps.map(m=>[m,SEEDS.filter(s=>best(m,c.key,s).win).length]))}));
 if(add){assert(!only);assert.equal(maps.length,add.length);assert.deepEqual(saved.rows.map(r=>r.key).sort(),raw.map(r=>r.key).sort(),'저장된 결과와 형태 목록이 다름');const by=new Map(saved.rows.map(r=>[r.key,r]));for(const r of raw){const o=by.get(r.key);r.gain={...o.gain,...r.gain};r.wins={...o.wins,...r.wins};}}
 const added=[...maps];if(add)maps.splice(0,maps.length,...g.H.added.map(m=>m.id).filter(m=>m in raw[0].gain));
 const poolRows=saved&&!add?saved.rows:raw,pools=Object.fromEntries(maps.map(m=>[m,poolRows.map(r=>r.gain[m])]));
 for(const r of raw){r.per=Object.fromEntries(maps.map(m=>[m,pct(pools[m],r.gain[m])]));r.score=mean(Object.values(r.per));}
 const all=saved&&!add?saved.rows:raw;for(const r of raw)r.rank=1+all.filter(x=>x.score>r.score+1e-12).length;raw.sort((a,b)=>b.score-a.score);
 const base=Object.fromEntries(added.map(m=>[m,SEEDS.map(s=>best(m,'base',s)).map(r=>(r.win?'승 ':'패 ')+Math.round(r.seconds))]));
 if(!only)fs.writeFileSync(OUT,JSON.stringify({date:'2026-12-27',conditions:{level:30,treasures:'complete',income:'MAX',combos:'disabled',seeds:SEEDS,policies:POLICIES,limit:300,battles:jobs.length+(add?saved.conditions.battles:0)},arenas:g.H.added.filter(m=>maps.includes(m.id)).map(m=>({id:m.id,name:names[m.id],rules:m.rules})),baseline:{...(add?saved.baseline:{}),...base},rows:raw},null,1));
 console.log('기준덱',JSON.stringify(base));for(const r of raw.slice(0,only?999:25))console.log(String(r.rank).padStart(3)+'/'+all.length,r.score.toFixed(3),r.name,maps.map(m=>names[m]+' '+Math.round(r.per[m]*100)+'%('+r.wins[m]+'승)').join(' · '));process.exit(0);
}

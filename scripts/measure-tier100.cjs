// 10.0 티어 증보: 9.2 전체 티어표(docs/simulations/tier92-2026-12-17.json, 395형태) 뒤로 생긴 형태를 같은 조건(Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·11맵·시드 3개·auto/smart2 중 유리한 쪽)으로 잰다.
// 기존 395형태의 순위·등급은 그대로 두고, 새 형태는 점수가 가장 가까운 기존 형태의 등급을 붙인다. 대조 형태를 다시 재서 9.2 결과와 같은지 확인한다.
// 악마 시험(점수에 넣지 않음): 11맵에는 악마가 없어서 모든 형태를 악마 맵 하나에서 따로 비교한다.
// 일부만: node scripts/measure-tier100.cjs --only brick:3:talents,marchyellow:3:talents (화면에만 출력, 파일은 쓰지 않음)
// 사용: node scripts/measure-tier100.cjs → docs/simulations/tier100-supplement-2026-12-21.json, docs/티어표/10.0-신규-반영-티어표-2026-12-21.md
const fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict'),crypto=require('crypto'),{Worker,isMainThread,parentPort,workerData}=require('worker_threads');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'work/tier100-20261221'),RUNTIME=path.join(OUT,'runtime'),SUPPORT=['benchred','benchyellow','benchblue','benchpurple'],SEEDS=[1,2,3],POLICIES=['auto','smart2'],DATE='2026-12-21';
const AKU=[['devilwan',400,5,12,5],['guiltypeng',400,15,5,12],['akkuma',300,40,1,40]].map(([type,mag,t,count,d])=>({type,mag,at:{t},count,delay:[d,d]}));
const profile=(e,h,j)=>{for(const id in h.spec)for(const k in h.spec[id])h.talents[id][k]=0;if(j.talents)for(const [k,[max]]of Object.entries(h.spec[j.unit]))h.talents[j.unit][k]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:j.form===3?[j.unit]:[],forms:j.form===1?{[j.unit]:1}:{}});};
if(!isMainThread){
 const{engine:e,hooks:h}=require(path.join(workerData,'scripts/tier-attack-engine.cjs'))(workerData),anc=h.maps.find(m=>m.id==='ancient'),keep=[...anc.rules];
 parentPort.on('message',jobs=>parentPort.postMessage(jobs.map(j=>{try{anc.rules.splice(0,anc.rules.length,...(j.map==='aku'?AKU:keep));profile(e,h,j);const r=e.simulate(j.map==='aku'?anc.i:h.maps.find(m=>m.id===j.map).i,1,j.unit?[...SUPPORT,j.unit]:SUPPORT,j.seed,300,j.policy);return {n:j.n,win:r.win,seconds:r.seconds,enemyHp:r.enemyHp};}catch(x){return {n:j.n,error:String(x.stack||x)};}})));
}else main().catch(x=>{console.error(x);process.exit(1);});
async function main(){
 const make=require('./full-harness.cjs'),sha=b=>crypto.createHash('sha256').update(b).digest('hex'),hashes={};
 for(const f of ['game.js',...make.DEFAULT_ADDONS,'scripts/full-harness.cjs','scripts/tier-attack-engine.cjs']){const b=fs.readFileSync(path.join(ROOT,f)),t=path.join(RUNTIME,f);hashes[f]=sha(b);fs.mkdirSync(path.dirname(t),{recursive:true});fs.writeFileSync(t,b);}
 const old=require('../docs/simulations/tier92-2026-12-17.json'),known=new Map(old.rows.map(r=>[r.key,r])),{engine:e,hooks:h}=require(path.join(RUNTIME,'scripts/tier-attack-engine.cjs'))(RUNTIME),maps=h.maps.map(m=>m.id);assert.equal(maps.length,11);
 const only=process.argv.includes('--only')?process.argv[process.argv.indexOf('--only')+1].split(','):null;
 const fresh=[];
 for(const id of e.roster.filter(i=>!i.startsWith('bench')))for(const form of [1,2,3]){if(known.has(id+':'+form)&&!only?.includes(id+':'+form))continue;profile(e,h,{unit:id,form});const s=e.unitStats(id);if(form===3&&!s.trueForm||form===2&&!s.evolved)continue;fresh.push({key:id+':'+form,id,form,name:e.names[id]+' '+form+'진',grade:e.gradeOf(id),stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),displayCost:s.cost,cooldown:s.cooldown,interval:s.interval}});}
 for(const id in h.spec){if(known.has(id+':3:talents'))continue;profile(e,h,{unit:id,form:3,talents:true});const s=e.unitStats(id);if(s.trueForm)fresh.push({key:id+':3:talents',id,form:3,talents:true,name:e.names[id]+' 3진 (풀본능)',grade:e.gradeOf(id),stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),displayCost:s.cost,cooldown:s.cooldown,interval:s.interval}});}
 if(only){for(const k of only)assert(fresh.some(f=>f.key===k),'새 형태가 아님 '+k);fresh.splice(0,fresh.length,...fresh.filter(f=>only.includes(f.key)));}
 const olds=old.rows.map(r=>({key:r.key,id:r.id,form:r.form,talents:r.key.endsWith('talents'),name:r.name,grade:r.grade})),controls=['azure:3','denim:2','mauve:2','navy:2','khaki:2','peach:3'].map(k=>{const r=olds.find(o=>o.key===k);assert(r,k);return r;});
 const jobs=[],refs=new Map(),add=(map,c)=>{for(const seed of SEEDS)for(const policy of POLICIES){refs.set([map,c?.key||'base',seed,policy].join('|'),jobs.length);jobs.push({n:jobs.length,map,seed,policy,unit:c?.id,form:c?.form,talents:!!c?.talents});}};
 for(const map of maps){add(map);for(const c of [...fresh,...controls])add(map,c);}add('aku');const akuForms=[...fresh,...olds.filter(o=>!only||fresh.some(f=>f.id===o.id)||controls.includes(o))];for(const c of akuForms)add('aku',c);
 console.log('새 형태',fresh.length,'대조',controls.length,'전투',jobs.length);
 const results=Array(jobs.length),workers=Array.from({length:Math.max(2,os.cpus().length-4)},()=>new Worker(__filename,{workerData:RUNTIME}));let next=0,done=0;
 await Promise.all(workers.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+8);next+=batch.length;const rows=await new Promise((ok,bad)=>{w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const r of rows){if(r.error)throw Error(r.error);results[r.n]=r;if(++done%800===0)console.log(done+'/'+jobs.length);}}}));await Promise.all(workers.map(w=>w.terminate()));
 for(const f in hashes)assert.equal(sha(fs.readFileSync(path.join(ROOT,f))),hashes[f],'측정 중 파일이 바뀜 '+f);
 const metric=r=>r.win?2-r.seconds/300:0,best=(map,key,seed)=>POLICIES.map(p=>results[refs.get([map,key,seed,p].join('|'))]).reduce((a,b)=>metric(b)>metric(a)?b:a),mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
 const gainOf=(map,key)=>mean(SEEDS.map(s=>metric(best(map,key,s))-metric(best(map,'base',s)))),pctIn=(pool,g)=>(pool.filter(v=>v<g-1e-9).length+pool.filter(v=>Math.abs(v-g)<=1e-9).length/2)/pool.length;
 let same=0;const diff=[];
 for(const map of maps)for(const c of controls){const o=old.perMap.find(p=>p.map===map&&p.key===c.key);for(const run of o.runs)for(const p of run.policies){const pol=p.policy||p.candidate.policy;for(const [k,key]of [['candidate',c.key],['baseline','base']]){const a=results[refs.get([map,key,run.seed,pol].join('|'))],b=p[k];if(a.win===b.win&&Math.abs(a.seconds-b.seconds)<1e-6)same++;else diff.push([map,key,run.seed,pol,b.win,b.seconds,'→',a.win,a.seconds].join(' '));}}}
 const pools=Object.fromEntries(maps.map(m=>[m,old.perMap.filter(p=>p.map===m).map(p=>p.gain)]));for(const m of maps)assert.equal(pools[m].length,395);
 const akuAll=akuForms.map(c=>({key:c.key,name:c.name,gain:gainOf('aku',c.key),wins:SEEDS.filter(s=>best('aku',c.key,s).win).length,seconds:mean(SEEDS.map(s=>best('aku',c.key,s).seconds))})).sort((a,b)=>b.gain-a.gain);akuAll.forEach(r=>r.rank=1+akuAll.filter(x=>x.gain>r.gain+1e-9).length);
 const score=key=>{const per=Object.fromEntries(maps.map(m=>[m,pctIn(pools[m],gainOf(m,key))]));return {per,score:mean(Object.values(per))};};
 const rows=fresh.map(c=>{const s=score(c.key),runs=maps.flatMap(m=>SEEDS.map(x=>best(m,c.key,x))),w=runs.filter(r=>r.win),near=old.rows.reduce((a,b)=>Math.abs(b.score-s.score)<Math.abs(a.score-s.score)?b:a);return {...c,...s,wins:w.length,conditions:33,meanWinSeconds:w.length?mean(w.map(r=>r.seconds)):300,tier:near.tier,nearest:near.name,rankAmongOld:1+old.rows.filter(r=>r.score>s.score+1e-12).length,akuRank:akuAll.find(a=>a.key===c.key).rank};}).sort((a,b)=>b.score-a.score);
 const before=controls.map(c=>({...c,remeasured:score(c.key).score,old:known.get(c.key).score,tier:known.get(c.key).tier,rank:known.get(c.key).rank,akuRank:akuAll.find(a=>a.key===c.key).rank}));
 if(!only)fs.writeFileSync(path.join(ROOT,'docs/simulations/tier100-supplement-'+DATE+'.json'),JSON.stringify({date:DATE,version:'10.0.0 출시 전',conditions:{level:30,treasures:'complete',income:'MAX',combos:'disabled',maps,seeds:SEEDS,policies:POLICIES,limit:300,battles:jobs.length,tierRule:'기존 395형태 고정, 점수가 가장 가까운 형태의 등급'},akuArena:AKU,controlCheck:{same,diff},rows,controls:before,aku:akuAll},null,1));
 console.log('대조 같은 전투',same,'다른 전투',diff.length);diff.slice(0,8).forEach(d=>console.log(' ',d));for(const c of before)console.log('대조',c.name,c.old.toFixed(4),'→',c.remeasured.toFixed(4),c.tier,c.rank,'악마',c.akuRank);
 if(only)for(const r of rows)console.log(r.name,maps.map(m=>m+' '+Math.round(r.per[m]*100)+'%').join(' · '));
 for(const r of rows)console.log(r.tier.padEnd(6),r.score.toFixed(4),r.rankAmongOld+'/395',r.wins+'/33','악마',r.akuRank,r.name);console.log('악마 상위',akuAll.slice(0,25).map(a=>a.rank+' '+a.name+' '+Math.round(a.seconds)+'초').join(', '));console.log('기준덱 악마',SEEDS.map(s=>best('aku','base',s)).map(r=>r.win+' '+Math.round(r.seconds)).join(', '));process.exit(0);
}

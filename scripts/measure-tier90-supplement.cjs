// 9.0 신규 형태 티어 증보: 12-06 공속 수정 후 전원 재측정(docs/simulations/tier-attack-fix-2026-12-06.json)과 같은 조건
// (Lv.30·보물 완성·수입 MAX·중립 기준덱 bench*·콤보 제외·10맵·시드 1~3·auto/smart2 중 유리한 쪽·300초)으로 새 형태만 잰다.
// 기존 360형태의 순위·등급은 바꾸지 않는다. 새 형태는 같은 맵별 백분위 방식으로 점수를 내고, 점수가 가장 가까운 기존 형태의 등급을 붙인다.
// 검증용으로 기존 형태 4개(애저 3진·크리스탈·코랄·베이비 블루 3진)를 다시 재서 12-06 결과와 전투 결과가 같은지 확인한다.
// 사용: node scripts/measure-tier90-supplement.cjs  →  work/tier90-supplement-20261209/, docs/simulations/tier90-supplement-2026-12-09.json, docs/티어표/9.0-신규-반영-티어표-2026-12-09.md
const fs=require('fs'),path=require('path'),os=require('os'),crypto=require('crypto'),assert=require('assert/strict'),{Worker,isMainThread,parentPort,workerData}=require('worker_threads');
// --91 measures four new evolutions and two talent sets against their previous forms.
const v91=process.argv.includes('--91');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,v91?'work/tier91-supplement-20261214':'work/tier90-supplement-20261209'),RUNTIME=path.join(OUT,'runtime'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
if(!isMainThread){const{engine:e,hooks:h}=require(path.join(workerData.runtime,'scripts/tier-attack-engine.cjs'))(workerData.runtime);parentPort.on('message',jobs=>{const rows=[];for(const j of jobs)try{for(const id of Object.keys(h.spec))for(const key of Object.keys(h.spec[id]))h.talents[id][key]=0;if(j.talents)for(const[key,[max]]of Object.entries(h.spec[j.unit]))h.talents[j.unit][key]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:j.form===3?[j.unit]:[],forms:j.form===1?{[j.unit]:1}:{}});const r=e.simulate(j.i,1,j.deck,j.seed,300,j.policy);rows.push({n:j.n,win:r.win,timeout:r.timeout,seconds:r.seconds,allyHp:r.allyHp,enemyHp:r.enemyHp});}catch(error){rows.push({n:j.n,error:String(error.stack||error)});}parentPort.postMessage(rows);});}
else main().catch(e=>{console.error(e);process.exit(1);});
async function main(){
 const make=require('./full-harness.cjs'),files=['game.js',...make.DEFAULT_ADDONS,'scripts/full-harness.cjs','scripts/tier-attack-engine.cjs'],hashes={};
 fs.mkdirSync(OUT,{recursive:true});for(const f of files){const b=fs.readFileSync(path.join(ROOT,f));hashes[f]=hash(b);const target=path.join(RUNTIME,f);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,b);}
 const old=require('../docs/simulations/tier-attack-fix-2026-12-06.json'),oldKeys=new Set(old.rows.map(r=>r.key));
 if(v91)for(const r of require('../docs/simulations/tier90-supplement-2026-12-09.json').rows)oldKeys.add(r.key);
 const{engine:e,hooks:h}=require(path.join(RUNTIME,'scripts/tier-attack-engine.cjs'))(RUNTIME),support=['benchred','benchyellow','benchblue','benchpurple'];
 const statsOf=(id,form,talents)=>{for(const u of Object.keys(h.spec))for(const key of Object.keys(h.spec[u]))h.talents[u][key]=0;if(talents)for(const[key,[max]]of Object.entries(h.spec[id]))h.talents[id][key]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:form===3?[id]:[],forms:form===1?{[id]:1}:{}});const s=e.unitStats(id);if(talents)for(const key of Object.keys(h.spec[id]))h.talents[id][key]=0;return s;};
 const candidates=[];
 for(const id of e.roster.filter(id=>!id.startsWith('bench')))for(const form of [1,2,3]){const key=id+':'+form;if(oldKeys.has(key))continue;const s=statsOf(id,form,false);if(form===3&&!s.trueForm||form===2&&!s.evolved)continue;candidates.push({key,id,form,talents:false,name:(id==="strollerlime"&&form===2?"음료 카트 라임":e.names[id])+' '+form+'진',grade:e.gradeOf(id),stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),cost:e.units[id].cost,displayCost:s.cost,cooldown:s.cooldown,interval:s.interval}});}
 for(const id of Object.keys(h.spec)){const key=id+':3:talents';if(oldKeys.has(key))continue;const s=statsOf(id,3,true);candidates.push({key,id,form:3,talents:true,name:e.names[id]+' 3진 (풀본능 기준)',grade:e.gradeOf(id),stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),cost:e.units[id].cost,displayCost:s.cost,cooldown:s.cooldown,interval:s.interval}});}
 if(!v91){const keys=new Set(require("../docs/simulations/tier90-supplement-2026-12-09.json").rows.map(r=>r.key));for(let i=candidates.length-1;i>=0;i--)if(!keys.has(candidates[i].key))candidates.splice(i,1)}
 if(v91)assert.deepEqual(candidates.map(c=>c.key).sort(),['charcoal:3','hacienda:3:talents','maroon:3','plum:3','silver:3','strollerlime:1','strollerlime:2','violet:3:talents']);
 else {assert.equal(candidates.filter(c=>!c.talents).length,16,'9.0 신규 형태 16개');assert.equal(candidates.filter(c=>c.talents).length,3,'9.0 풀본능 3개');
 }
 const controls=(v91?candidates.filter(c=>c.id!=="strollerlime").map(c=>c.id+':'+(c.talents?3:2)) : ['azure:3','crystal:3','coral:3','babyblue:3']).map(key=>{const r=old.rows.find(r=>r.key===key);assert(r,key);return {key,id:r.id,form:r.form,talents:false,control:true,name:r.name};});
 const seeds=[1,2,3],policies=['auto','smart2'],jobs=[],refs=[];
 for(const map of h.maps)for(const seed of seeds)for(const policy of policies){const baseline=jobs.length;jobs.push({n:baseline,i:map.i,seed,policy,deck:support});for(const c of [...candidates,...controls]){const n=jobs.length;jobs.push({n,i:map.i,seed,policy,deck:[...support,c.id],unit:c.id,form:c.form,talents:!!c.talents});refs.push({map:map.id,key:c.key,seed,policy,baseline,candidate:n});}}
 console.log('START',candidates.length,'new +',controls.length,'controls;',jobs.length,'battles');
 const results=Array(jobs.length),workers=Array.from({length:Math.max(2,os.cpus().length-2)},()=>new Worker(__filename,{workerData:{runtime:RUNTIME}}));let next=0,done=0;
 try{await Promise.all(workers.map(async w=>{while(next<jobs.length){const batch=jobs.slice(next,next+8);next+=batch.length;const out=await new Promise((resolve,reject)=>{const ok=x=>{w.off('error',bad);resolve(x)},bad=x=>{w.off('message',ok);reject(x)};w.once('message',ok);w.once('error',bad);w.postMessage(batch);});for(const r of out){if(r.error)throw Error(r.error);results[r.n]=r;done++;}if(done%240<8)console.log('PROGRESS',done+'/'+jobs.length);}}));}finally{await Promise.all(workers.map(w=>w.terminate()));}
 fs.writeFileSync(path.join(OUT,'results.json'),JSON.stringify(results));
 const changed=Object.entries(hashes).filter(([f,v])=>hash(fs.readFileSync(path.join(ROOT,f)))!==v).map(([f])=>f);assert.equal(changed.length,0,'측정 중 전투 파일이 바뀜: '+changed.join(', '));
 // ---- 점수: 12-06 보고서와 같은 계산(시드마다 두 출격 방식 중 유리한 쪽, 기준덱 대비 이득의 맵별 백분위 평균). 백분위의 비교 집단은 기존 360형태로 고정한다.
 const metric=r=>r.win?2-r.seconds/300:0,best=(a,b)=>metric(a)>=metric(b)?a:b,lookup=new Map(refs.map(r=>[[r.map,r.key,r.seed,r.policy].join('|'),r])),perMap=[];
 for(const map of h.maps)for(const c of [...candidates,...controls]){const runs=seeds.map(seed=>{const ps=policies.map(policy=>{const ref=lookup.get([map.id,c.key,seed,policy].join('|'));return {policy,candidate:{...results[ref.candidate],policy},baseline:{...results[ref.baseline],policy}};});const cand=best(ps[0].candidate,ps[1].candidate),base=best(ps[0].baseline,ps[1].baseline);return {seed,gain:metric(cand)-metric(base),candidate:cand,baseline:base,policies:ps};});
  const pool=old.perMap.filter(p=>p.map===map.id).map(p=>p.gain);assert.equal(pool.length,360);const gain=runs.reduce((n,r)=>n+r.gain,0)/runs.length;
  perMap.push({map:map.id,key:c.key,id:c.id,form:c.form,talents:!!c.talents,control:!!c.control,gain,pct:(pool.filter(v=>v<gain-1e-9).length+pool.filter(v=>Math.abs(v-gain)<=1e-9).length/2)/pool.length,wins:runs.filter(r=>r.candidate.win).length,runs});}
 // 검증: 기존 형태 4개의 전투가 12-06 결과와 같은지(승패·시간·적 성 체력)
 let same=0,diff=[];for(const p of perMap.filter(p=>p.control)){const o=old.perMap.find(x=>x.map===p.map&&x.key===p.key);for(const run of p.runs){const or=o.runs.find(r=>r.seed===run.seed);for(const pol of run.policies){const op=or.policies.find(x=>x.policy===pol.policy);for(const k of ['candidate','baseline']){const a=pol[k],b=op[k];if(a.win===b.win&&Math.abs(a.seconds-b.seconds)<1e-6&&Math.abs(a.enemyHp-b.enemyHp)<1e-6)same++;else diff.push([p.map,p.key,run.seed,pol.policy,k,a.win,b.win,a.seconds,b.seconds].join(' '));}}}}
 const oldRows=[...old.rows].sort((a,b)=>b.score-a.score);
 const rows=candidates.map(c=>{const maps=perMap.filter(p=>p.key===c.key),wins=maps.flatMap(p=>p.runs.filter(r=>r.candidate.win)),score=maps.reduce((n,p)=>n+p.pct,0)/maps.length,near=oldRows.reduce((a,b)=>Math.abs(b.score-score)<Math.abs(a.score-score)?b:a),above=oldRows.filter(r=>r.score>score+1e-12).length;
  return {...c,score,wins:wins.length,conditions:30,meanWinSeconds:wins.length?wins.reduce((n,r)=>n+r.candidate.seconds,0)/wins.length:300,tier:near.tier,nearest:near.name,rankAmongOld:above+1};}).sort((a,b)=>b.score-a.score);
 const date=v91?'2026-12-15':'2026-12-09';
 fs.writeFileSync(path.join(ROOT,'docs/simulations/tier'+(v91?'91':'90')+'-supplement-'+date+'.json'),JSON.stringify({date,version:v91?'9.1.0':'local 9.0 work before release',conditions:{...old.conditions,battles:jobs.length,newForms:v91?6:16,newFullTalentForms:v91?2:3,controls:controls.map(c=>c.key),percentilePool:'12-06 360 forms (fixed)',tierRule:'existing 360 ranks/tiers unchanged; each new form takes the tier of the existing form with the nearest score'},controlCheck:{same,diff},rows,perMap},null,1));
 const gradeNames={basic:'기본',ex:'EX',rare:'레어',sr:'슈퍼 레어',uber:'울슈레'},mapNames=Object.fromEntries(h.maps.map(m=>[m.id,m.name.replace('티어 시험 · ','')]));
 let md='# 9.0 신규 반영 티어표 (증보) · '+date+'\n\n[12-06 공속 수정 후 전원 재측정](공속-수정후-전체-티어표-2026-12-06.md)과 **같은 조건**(Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·10맵·시드 3개·auto/smart2 중 유리한 쪽)으로 9.0 신규 16형태와 풀본능 3형태만 쟀다('+jobs.length+'판). 기존 360형태의 순위·등급은 그대로 두고, 새 형태는 같은 맵별 백분위 계산(비교 집단은 기존 360형태 고정)으로 점수를 낸 뒤 **점수가 가장 가까운 기존 형태의 등급**을 붙였다. 기존 순위 칸은 "기존 360형태 중 몇 번째에 해당하는가"다.\n\n검증: 기존 4형태(애저 3진·크리스탈·코랄·베이비 블루 3진)를 다시 재서 12-06 결과와 비교했다 — 같은 전투 '+same+'건, 다른 전투 '+diff.length+'건.\n\n|형태|등급|티어|점수|기존 순위|승리|평균 승리 시간|가까운 기존 형태|\n|---|---|---|---:|---:|---:|---:|---|\n';
 for(const r of rows)md+=`|${r.name}|${gradeNames[r.grade]||r.grade}|**${r.tier}**|${r.score.toFixed(4)}|${r.rankAmongOld}/360|${r.wins}/30|${r.meanWinSeconds.toFixed(1)}초|${r.nearest}|\n`;
 md+='\n## 맵별 백분위\n\n|형태|'+h.maps.map(m=>mapNames[m.id]).join('|')+'|\n|---|'+h.maps.map(()=>'---:').join('|')+'|\n';
 for(const r of rows)md+='|'+r.name+'|'+h.maps.map(m=>Math.round(perMap.find(p=>p.key===r.key&&p.map===m.id).pct*100)+'%').join('|')+'|\n';
 md+='\n한계: 특정 속성 시험 맵에서 기준덱과 함께 지는 경우 이득 0으로 동점 처리된다(기존 표와 같은 한계). 콤보·본능 외 육성 차이는 반영하지 않는다. 풀본능 형태는 본능을 모두 산 3진이다.\n';
 if(v91)require('./report-tier91.cjs')();
 else fs.writeFileSync(path.join(ROOT,'docs/티어표/9.0-신규-반영-티어표-'+date+'.md'),md);
 console.log('CONTROL same',same,'diff',diff.length);for(const r of rows)console.log(r.tier.padEnd(6),r.score.toFixed(4),String(r.rankAmongOld).padStart(3)+'/360',r.wins+'/30',r.name);
 process.exit(0);
}

const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),date='2026-11-27',dir=path.join(root,'work/story-ex89-omni-20261127');
const m=JSON.parse(fs.readFileSync(path.join(dir,'metadata.json'))),results=JSON.parse(fs.readFileSync(path.join(dir,'results.json'))),old=require('../docs/simulations/tier88-supplement-2026-11-27.json');
assert.equal(results.length,300);assert(results.every(r=>r&&!r.error));
const ids=['onyx','selenite'],score=r=>r.win?2-r.seconds/300:0,best=(a,b)=>score(a)>=score(b)?a:b;
const lookup=new Map(m.jobs.map(j=>[[j.map,j.unit||'baseline',j.form||0,j.seed,j.policy].join('|'),results[j.n]]));
const get=(map,id,form,seed,policy)=>lookup.get([map,id,form,seed,policy].join('|')),verified=new Set();
for(const p of old.perMap.filter(p=>ids.includes(p.id)&&p.form===2))for(const run of p.runs)for(const pair of run.policies)for(const[id,form,v]of [[p.id,2,pair.candidate],['baseline',0,pair.baseline]]){
 const key=[p.map,id,form,run.seed,pair.policy].join('|'),fresh=get(p.map,id,form,run.seed,pair.policy);
 assert.equal(fresh.win,v.win,key+' win');assert(Math.abs(fresh.seconds-v.seconds)<1e-8,key+' time');assert(Math.abs(fresh.enemyHp-v.enemyHp)<1e-6,key+' enemyHP');verified.add(key);
}assert.equal(verified.size,180,'two second forms and baseline must reproduce historical data');
const perMap=structuredClone(old.perMap),candidates=old.rows.map(r=>({...structuredClone(r),previousRank:r.rank,previousTier:r.tier})),current=[];
for(const c of m.candidates){
 const s=c.stats,entry={key:c.key,id:c.id,form:c.form,name:c.name,grade:'ex',measured89:true,stats:{hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),backRange:Math.round((s.backRange||0)/.034),attackClass:s.attackClass,cost:s.cost,cooldown:s.cooldown,interval:s.interval,speed:s.speed}};
 const existing=candidates.find(r=>r.key===c.key);if(existing)Object.assign(existing,entry);else candidates.push({...entry,new89:true});
 for(const map of m.maps){
  const runs=m.seeds.map(seed=>{const policies=m.policies.map(policy=>({policy,candidate:{...get(map.id,c.id,c.form,seed,policy),policy},baseline:{...get(map.id,'baseline',0,seed,policy),policy}})),candidate=best(policies[0].candidate,policies[1].candidate),baseline=best(policies[0].baseline,policies[1].baseline);
   return{seed,gain:score(candidate)-score(baseline),candidate,baseline,policyFlip:(score(policies[0].candidate)-score(policies[0].baseline))*(score(policies[1].candidate)-score(policies[1].baseline))<0,policies};});
  const row={map:map.id,key:c.key,id:c.id,form:c.form,talents:false,gain:runs.reduce((n,r)=>n+r.gain,0)/runs.length,wins:runs.filter(r=>r.candidate.win).length,runs};
  current.push(row);const i=perMap.findIndex(r=>r.map===row.map&&r.key===row.key);if(i<0)perMap.push(row);else perMap[i]=row;
 }
}
assert.equal(candidates.length,330);assert.equal(new Set(candidates.map(r=>r.key)).size,330);assert.equal(perMap.length,3300);
for(const map of old.maps){const pool=perMap.filter(r=>r.map===map.id);assert.equal(pool.length,330);for(const r of pool)r.pct=(pool.filter(p=>p.gain<r.gain-1e-9).length+pool.filter(p=>Math.abs(p.gain-r.gain)<=1e-9).length/2)/pool.length;}
const rows=candidates.map(c=>{const p=perMap.filter(r=>r.key===c.key),wins=p.flatMap(r=>r.runs.filter(s=>s.candidate.win));return{...c,score:p.reduce((n,r)=>n+r.pct,0)/p.length,wins:wins.length,conditions:30,meanWinSeconds:wins.length?wins.reduce((n,r)=>n+r.candidate.seconds,0)/wins.length:300,policyFlips:p.flatMap(r=>r.runs).filter(r=>r.policyFlip).length};})
 .sort((a,b)=>b.score-a.score||b.wins-a.wins||a.meanWinSeconds-b.meanWinSeconds||a.id.localeCompare(b.id,'en')||b.form-a.form);
const scale=old.scale,groups=scale.map((t,i)=>{const start=Math.floor(i*rows.length/scale.length),end=Math.floor((i+1)*rows.length/scale.length),group=rows.slice(start,end);assert(group.length>=2&&group.length<=3);group.forEach((r,j)=>Object.assign(r,{rank:start+j+1,tier:t.label}));return{label:t.label,start:start+1,end,rows:group};});
const comparisons=ids.map(id=>{
 const before=rows.find(r=>r.id===id&&r.form===2),after=rows.find(r=>r.id===id&&r.form===3),paired=[],maps=[];
 for(const map of m.maps){const a=current.find(p=>p.map===map.id&&p.id===id&&p.form===2),b=current.find(p=>p.map===map.id&&p.id===id&&p.form===3);
  for(const run of a.runs){const other=b.runs.find(r=>r.seed===run.seed);if(run.candidate.win&&other.candidate.win)paired.push(run.candidate.seconds-other.candidate.seconds);}
  maps.push({id:map.id,name:map.name,beforeWins:a.wins,afterWins:b.wins,beforeGain:a.gain,afterGain:b.gain});
 }
 return{id,name:before.name.replace(' 2진',''),before:{rank:before.rank,tier:before.tier,wins:before.wins,stats:before.stats},after:{rank:after.rank,tier:after.tier,wins:after.wins,stats:after.stats},pairedConditions:paired.length,pairedSecondsSaved:paired.length?paired.reduce((a,b)=>a+b,0)/paired.length:null,maps};
});
const output={version:'8.9 story EX measured supplement',date,historicalSource:'tier88-supplement-2026-11-27.json',method:'Reuse historical results; remeasure Onyx/Selenite second forms, add their third forms and recompute map percentiles over 330 forms',conditions:{...old.conditions,newBattles:300,verifiedOverlap:180,incrementalUniqueBattles:120},sourceHashes:m.hashes,sourceNote:m.source,maps:old.maps,rows,talents:rows.filter(r=>r.talents),perMap,scale,comparisons};
assert.equal(output.talents.length,old.talents.length);
fs.writeFileSync(path.join(root,'docs/simulations/tier89-story-ex-'+date+'.json'),JSON.stringify(output));
fs.writeFileSync(path.join(root,'docs/simulations/story-ex89-compare-'+date+'.json'),JSON.stringify({metadata:m,results,comparisons}));
const sec=n=>n===null?'없음':n.toFixed(1)+'초',pct=n=>(n*100).toFixed(1)+'%';
const lines=['# 8.9 세계편 EX 3진 반영 티어표 · '+date,'','아군 138명·330형태. 오닉스·셀레나이트의 3진 2형태를 추가한 증보판이며 전체 캐릭터를 새로 측정한 표가 아니다.','','## 조건','','- Lv.30·보물 완성·수입 MAX·지원 4명+후보 1칸. 고대종 포함 10맵·3시드·auto/smart2·300초. 방식별로 나은 결과를 사용한다.','- 2진·3진 각각 60판과 기준 덱 60판, 합계 300판. 2진과 기준 덱 180판의 승패·시간·적 성 체력이 이전 자료와 일치했다.','- 나머지는 8.8 증보판 결과를 재사용한다. 기존 본능 보유 3진의 풀본능 기준도 유지한다.','- 승리 점수 2−초/300, 패배 0. 맵별 덱 기여도를 백분위로 환산한 평균 순위다. 기존 114개 세부 등급에 순위대로 2~3형태씩 배분한다.','- 상대 순위여서 신규 형태를 추가하는 것만으로 다른 캐릭터 등급이 달라질 수 있다. 관련 없는 미커밋 파일도 시험에 읽히므로 파일별 해시를 원자료에 기록했다.','','## 2진과 3진 비교','','| 캐릭터 | 2진 티어·순위 | 3진 티어·순위 | 승리 조건 | 공통 승리 평균 단축 |','| --- | --- | --- | --- | ---: |'];
for(const c of comparisons)lines.push(`| ${c.name} | ${c.before.tier} · ${c.before.rank}위 | **${c.after.tier} · ${c.after.rank}위** | ${c.before.wins} → ${c.after.wins}/30 | ${sec(c.pairedSecondsSaved)} |`);
for(const c of comparisons)lines.push('',`- ${c.name}: 2진 ${c.before.wins}/30승 → 3진 ${c.after.wins}/30승. 공통 승리 ${c.pairedConditions}조건에서 ${c.pairedSecondsSaved>=0?'평균 '+sec(c.pairedSecondsSaved)+' 단축':'평균 '+sec(-c.pairedSecondsSaved)+' 느려짐'}.`);
lines.push('','오닉스는 사거리 250·앞 250~뒤 -100 전방위를 적용한 재측정이다. 셀레나이트는 기존 3진 수치를 유지했다. 다른 확정 능력치는 임의로 변경하지 않았다. 사거리 200 당시의 오닉스 L−·15/30승을 이번 결과로 대체한다.');
lines.push('','단축 시간이 음수이면 3진이 더 느렸다. 두 형태 모두 승리한 동일 맵·시드에서만 시간을 비교했다.','','## 맵별 결과','','| 캐릭터 | 시험 맵 | 2진 | 3진 |','| --- | --- | ---: | ---: |');
for(const c of comparisons)for(const p of c.maps)lines.push(`| ${c.name} | ${p.name} | ${p.beforeWins}/3 | ${p.afterWins}/3 |`);
lines.push('','## 수치','','| 캐릭터 | 사거리 2진 → 3진 | 이동속도 2진 → 3진 | 체력·공격력 |','| --- | --- | --- | --- |');for(const c of comparisons)lines.push(`| ${c.name} | ${c.before.stats.range} → ${c.after.stats.range} | ${Number(c.before.stats.speed.toFixed(2))} → ${Number(c.after.stats.speed.toFixed(2))} | 추가 증가 없음 |`);
lines.push('','직접 3타 합계 피해는 기존 한 번과 같고 타격마다 메탈 제외 모든 적 정지 30%·기본 2초가 적용된다. 기존 능력은 유지한다. 정지·이속·사거리 변화 각각의 기여도를 분리한 시험은 아니다.','','## 티어 한눈에','','| 티어 | 순위 | 캐릭터 |','| --- | --- | --- |');
for(const g of groups)lines.push(`| ${g.label} | ${g.start}–${g.end} | ${g.rows.map(r=>r.name).join(' · ')} |`);
lines.push('','## 전체 순위','','| 순위 | 티어 | 형태 | 합산 백분위 | 승리 조건 |','| ---: | --- | --- | ---: | ---: |');for(const r of rows)lines.push(`| ${r.rank} | ${r.tier} | ${r.name} | ${pct(r.score)} | ${r.wins}/30 |`);
lines.push('','한 슬롯의 덱 기여도다. 실패한 조건은 모두 0점이라 전선 유지·적 성 진행도 차이는 반영하지 못한다. 특화 맵과 편성에 따라 실전 가치는 달라지며 전체 최강 덱은 재측정하지 않았다.','',`[원자료](../simulations/tier89-story-ex-${date}.json) · [300판 전투 기록](../simulations/story-ex89-compare-${date}.json) · [이전 8.8 표](8.8-신규-반영-티어표-${date}.md).`);
const currentHash=require('crypto').createHash('sha256').update(fs.readFileSync(path.join(root,'story-ex-third89.js'))).digest('hex');
if(currentHash!==m.hashes['story-ex-third89.js'])lines.splice(2,0,'> 주의: 이 측정 이후 전투 능력치 코드가 수정되었다. 오닉스 L−·15/30승은 사거리 200 당시의 결과이며, 현재 확정한 사거리 250·전방위의 성능은 재측정 전이다.','');
fs.writeFileSync(path.join(root,'docs/티어표/8.9-세계편-EX-3진-티어표-'+date+'.md'),lines.join('\n')+'\n');
fs.writeFileSync(path.join(dir,'summary.json'),JSON.stringify(comparisons,null,2));console.log(JSON.stringify(comparisons,null,2));

const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),work=path.join(root,'work/tier92-20261217');
const read=file=>JSON.parse(fs.readFileSync(path.join(work,file),'utf8'));
const meta=read('metadata.json'),results=read('results.json');
assert.equal(results.length,meta.jobs.length);
assert(results.every((row,index)=>row&&row.n===index&&!row.error));
for(const [file,digest] of Object.entries(meta.source.hashes)){
 const current=createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
 assert.equal(current,digest,'Combat input changed: '+file);
}
const candidates=[...meta.candidates,...meta.talentCandidates];
const maps=meta.maps.map(map=>map.id);
const conditions=maps.length*meta.seeds.length;
const metric=r=>r.win?2-r.seconds/300:0;
const best=rows=>rows.reduce((a,b)=>metric(b)>metric(a)?b:a);
const groups=new Map(),perMap=[];
for(const ref of meta.refs){
 const key=[ref.map,ref.key,ref.seed].join('|');
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push(ref);
}
for(const map of maps){
 const pool=[];
 for(const form of candidates){
  const seeds=meta.seeds.map(seed=>{
   const refs=groups.get([map,form.key,seed].join('|'));
   assert.equal(refs.length,meta.policies.length);
   const policies=refs.map(ref=>({
    policy:ref.policy,candidate:results[ref.candidate],baseline:results[ref.baseline]
   }));
   const candidate=best(policies.map(p=>p.candidate)),baseline=best(policies.map(p=>p.baseline));
   return {seed,gain:metric(candidate)-metric(baseline),candidate,baseline,policies};
  });
  pool.push({map,key:form.key,runs:seeds,gain:seeds.reduce((sum,r)=>sum+r.gain,0)/seeds.length});
 }
 for(const r of pool){
  const below=pool.filter(p=>p.gain<r.gain-1e-9).length;
  const tied=pool.filter(p=>Math.abs(p.gain-r.gain)<=1e-9).length;
  r.pct=(below+tied/2)/pool.length;
  r.wins=r.runs.filter(run=>run.candidate.win).length;
 }
 perMap.push(...pool);
}
const rows=candidates.map(form=>{
 const trials=perMap.filter(r=>r.key===form.key);
 const wins=trials.flatMap(r=>r.runs.filter(run=>run.candidate.win));
 const traitless=trials.find(r=>r.map==='traitless');
 const name=form.key==='strollerlime:2'?'음료 카트 라임 2진':form.name;
 return {...form,name,score:trials.reduce((sum,r)=>sum+r.pct,0)/maps.length,wins:wins.length,conditions,
  meanWinSeconds:wins.length?wins.reduce((sum,r)=>sum+r.candidate.seconds,0)/wins.length:300,
  traitless:{pct:traitless.pct,wins:traitless.wins,gain:traitless.gain}};
}).sort((a,b)=>b.score-a.score||b.wins-a.wins||a.meanWinSeconds-b.meanWinSeconds||a.id.localeCompare(b.id,'en')||b.form-a.form);
const bands=meta.scale.map(({label},index)=>{
 const start=Math.floor(index*rows.length/meta.scale.length);
 const end=Math.floor((index+1)*rows.length/meta.scale.length);
 const members=rows.slice(start,end);
 assert(members.length>=3&&members.length<=4);
 members.forEach((row,i)=>Object.assign(row,{rank:start+i+1,tier:label}));
 return {label,start:start+1,end,members};
});
const {engine,hooks}=require(path.join(meta.source.runtime,'scripts/tier-attack-engine.cjs'))(meta.source.runtime);
for(const row of rows.filter(r=>r.talents)){
 const levels=hooks.talents[row.id];
 for(const [key,[max]] of Object.entries(hooks.spec[row.id]))levels[key]=max;
 engine.setProfile({level:30,trueForms:[row.id],readvents:true,maxIncome:true});
 const s=engine.unitStats(row.id);
 row.stats={...row.stats,hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),displayCost:s.cost,cooldown:s.cooldown,interval:s.interval};
 for(const key of Object.keys(levels))levels[key]=0;
}
const date=meta.date,stem='9.2-전체-티어표-'+date,jsonName='tier92-'+date+'.json';
const forms=meta.candidates.length,talents=meta.talentCandidates.length,allies=new Set(rows.map(r=>r.id)).size;
const output={date,version:'9.2 로컬 작업본',conditions:{level:30,treasures:'complete',income:'MAX',combos:'disabled',
 support:meta.support,maps:maps.length,seeds:meta.seeds,policies:meta.policies,limit:300,battles:results.length,
 normalForms:forms,fullTalentForms:talents,allocation:meta.tierAllocation},scale:meta.scale,maps:meta.maps,source:meta.source,rows,perMap};
fs.writeFileSync(path.join(root,'docs/simulations',jsonName),JSON.stringify(output));
const pct=n=>(n*100).toFixed(1)+'%';
const focusKeys=['iridescent:1','iridescent:2','dandelion:3','forest:3','canary:3','grey:3',
 'cobalt:3','cobalt:3:talents','brown:3','brown:3:talents','strollerlime:1','strollerlime:2'];
const focus=focusKeys.map(key=>rows.find(r=>r.key===key));
assert(focus.every(Boolean));
const header=['| 순위 | 티어 | 형태 | 종합 백분위 | 승리 조건 | 무속성 백분위 | 무속성 승리 |',
 '|---:|---|---|---:|---:|---:|---:|'];
const line=r=>`| ${r.rank} | ${r.tier} | ${r.name} | ${pct(r.score)} | ${r.wins}/${conditions} | ${pct(r.traitless.pct)} | ${r.traitless.wins}/3 |`;
const lines=[
 '# 9.2 전체 아군 티어표 · '+date,'',
 `${allies}명, 일반 ${forms}형태와 풀본능 ${talents}형태를 새로 측정했다. 기준 덱을 포함해 총 ${results.length.toLocaleString('ko-KR')}판이다.`,'',
 '## 측정 조건','',
 '- Lv.30, 보물 완성, 수입 최대, 콤보 제외. 중립 기준 덱에 후보 1칸을 추가했다.',
 '- 범용·빨간 적·검은 적·천사·에이리언·떠 있는 적·메탈·좀비·파동·고대종·무속성 시험 맵에서 시드 3개와 출격 방식 2개를 사용했다.',
 '- 각 맵과 시드에서 auto·smart2 중 더 좋은 결과를 적용했다. 승리는 클리어 시간이 짧을수록 높게 평가하고 패배는 0점으로 처리했다.',
 '- 맵마다 기준 덱 대비 점수 차를 백분위로 바꿔 같은 비중으로 평균했다. 무속성 맵은 고릴라·캥거류·코알락교로 구성된다.',
 '- 일반 형태와 풀본능 형태를 하나의 순위로 묶고 기존 114등급에 3~4형태씩 배정했다.',
 '- 무속성 맵과 평가 대상이 추가됐으므로 이전 표와의 등급 차이는 같은 조건의 밸런스 전후 비교로 볼 수 없다.','',
 '## 9.2 주요 형태와 라임 아종','',...header,...focus.map(line),'',
 '## 티어 한눈에','','| 티어 | 순위 | 캐릭터 |','|---|---:|---|',
 ...bands.map(b=>`| ${b.label} | ${b.start}–${b.end} | ${b.members.map(r=>r.name).join(' · ')} |`),'',
 '## 전체 순위','',...header,...rows.map(line),'',
 `[맵별·시드별 전투 기록](../simulations/${jsonName})`,''
];
const dir=path.join(root,'docs/티어표');
fs.writeFileSync(path.join(dir,stem+'.md'),lines.join('\n'));
const readme=path.join(dir,'README.md');
let index=fs.readFileSync(readme,'utf8');
if(!index.includes(stem)){
 index=index.replace('**최신 140명·360형태, 21,660전**','당시 140명·360형태, 21,660전');
 index=index.replace(/^(# 아군 티어표)\r?\n/,`$1\n\n- [9.2 전체 아군 티어표](${stem}.md) · 최신 ${allies}명·${rows.length}형태, 무속성 포함 ${maps.length}개 맵.\n`);
 fs.writeFileSync(readme,index);
}
console.log(JSON.stringify({allies,forms,talents,battles:results.length,
 top:rows.slice(0,5).map(r=>[r.name,r.tier,r.rank,r.wins]),
 focus:focus.map(r=>[r.name,r.tier,r.rank,r.wins,r.traitless])},null,2));

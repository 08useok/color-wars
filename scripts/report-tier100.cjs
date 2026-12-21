// docs/simulations/tier100-supplement-2026-12-21.json → 10.0 신규 반영 티어표 문서
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'..'),t=require('../docs/simulations/tier100-supplement-2026-12-21.json'),o=require('../docs/simulations/tier92-2026-12-17.json');
const old=new Map(o.rows.map(r=>[r.key,r])),aku=new Map(t.aku.map(a=>[a.key,a])),G={basic:'기본',ex:'EX',rare:'레어',sr:'슈퍼 레어',uber:'울슈레'},N={general:'범용',red:'빨간 적',black:'검은 적',angel:'천사',alien:'에이리언',floating:'떠 있는 적',metal:'메탈',zombie:'좀비',wave:'파동',traitless:'무속성',ancient:'고대종'},M=t.conditions.maps;
const base=r=>old.get(r.talents?r.id+':3':r.form===3?r.id+':2':'');
let m=`# 10.0 신규 반영 티어표 (증보) · 2026-12-21

[9.2 전체 아군 티어표](9.2-전체-티어표-2026-12-17.md) 뒤로 생긴 20형태와 풀본능 9개를 같은 조건(Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·11맵·시드 3개·auto/smart2 중 유리한 쪽)으로 쟀다. 악마 시험을 합쳐 모두 ${t.conditions.battles.toLocaleString()}판. 기존 395형태의 순위·등급은 그대로 두고, 새 형태에는 **점수가 가장 가까운 기존 형태의 등급**을 붙였다. "순위"는 기존 395형태 중 몇 번째에 해당하는가다.

검증: 기존 6형태를 다시 재서 9.2 결과와 비교했다. 같은 전투 ${t.controlCheck.same}건, 다른 전투 ${t.controlCheck.diff.length}건.

|형태|희귀도|티어|순위|바뀌기 전|점수|승리|평균 승리 시간|악마 시험 순위|
|---|---|---|---:|---|---:|---:|---:|---:|
`;
for(const r of t.rows){const b=base(r);m+=`|${r.name}|${G[r.grade]||r.grade}|**${r.tier}**|${r.rankAmongOld}/395|${b?`${b.form}진 ${b.tier} (${b.rank}위)`:'—'}|${r.score.toFixed(4)}|${r.wins}/33|${r.meanWinSeconds.toFixed(1)}초|${r.akuRank}/${t.aku.length}|\n`;}
m+=`
## 악마 시험 (티어 점수에 넣지 않음)

위 11맵에는 악마가 없어서 악마 대항 능력이 티어에 드러나지 않는다. 그래서 기존 형태까지 모두 악마 맵 하나에서 따로 비교했다(데빌완 400%·길티 펭 400%·악마 각하 300%, 적 성 300만). 맵 하나의 결과라 참고용이다.

|순위|형태|평균 시간|
|---:|---|---:|
`;
for(const a of t.aku.slice(0,20))m+=`|${a.rank}|${a.name}|${a.seconds.toFixed(1)}초|\n`;
m+='\n10.0에서 악마 대항이 생긴 형태의 변화:\n\n|형태|전|후|\n|---|---:|---:|\n';
for(const [k,b]of [['peach:3:talents','peach:3'],['mauve:3','mauve:2'],['denim:3','denim:2'],['navy:3','navy:2'],['ruby:3:talents','ruby:3']])m+=`|${aku.get(k).name}|${aku.get(b).rank}위 · ${aku.get(b).seconds.toFixed(1)}초|${aku.get(k).rank}위 · ${aku.get(k).seconds.toFixed(1)}초|\n`;
m+='\n## 맵별 백분위\n\n|형태|'+M.map(x=>N[x]||x).join('|')+'|\n|---|'+M.map(()=>'---:').join('|')+'|\n';
for(const r of t.rows)m+='|'+r.name+'|'+M.map(x=>Math.round(r.per[x]*100)+'%').join('|')+'|\n';
m+='\n한계: 기준덱이 이미 이기는 맵에서는 빨리 끝내는 공격형이 유리하고, 버티기나 실드 깨기 같은 역할은 낮게 나온다. 콤보는 반영하지 않는다. 풀본능은 본능을 모두 산 3진이다.\n';
fs.writeFileSync(path.join(R,'docs/티어표/10.0-신규-반영-티어표-2026-12-21.md'),m);
for(const k of ['peach:3:talents','mauve:3','denim:3','navy:3','peach:3','mauve:2','denim:2','navy:2'])console.log(aku.get(k).name,aku.get(k).rank,aku.get(k).seconds.toFixed(1));const w=t.rows.find(r=>r.key==='wheat:2');console.log(M.map(x=>N[x]+Math.round(w.per[x]*100)).join(' '));const d=t.rows.find(r=>r.key==='darklilac:3:talents');console.log(JSON.stringify(d.stats));

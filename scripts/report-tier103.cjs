// docs/simulations/tier103-full-2026-12-28.json(전원 재측정) → docs/티어표/10.3-전체-티어표-2026-12-28.md. 전투는 하지 않는다.
// 등급은 9.2와 같은 방식: 통합 순위를 114등급에 고르게 나눈다.
const fs=require('fs'),path=require('path'),S=n=>require('../docs/simulations/'+n+'.json'),d=S('tier103-full-2026-12-28'),o=S('tier92-2026-12-17'),old=new Map(o.rows.map(r=>[r.key,r]));
const G={basic:'기본',ex:'EX',rare:'레어',sr:'슈퍼레어',uber:'울슈레'},N={general:'범용',red:'빨간 적',black:'검은 적',angel:'천사',alien:'에이리언',floating:'떠 있는 적',metal:'메탈',zombie:'좀비',wave:'파동',traitless:'무속성',ancient:'고대종'},R=d.rows,M=d.conditions.maps,L=o.scale.map(s=>s.label);
L.forEach((label,i)=>{for(let k=Math.floor(i*R.length/L.length);k<Math.floor((i+1)*R.length/L.length);k++)R[k].tier=label;});
const top=new Map();for(const r of R)if(!top.has(r.id))top.set(r.id,r);
let m=`# 10.3 전체 아군 티어표 · 2026-12-28

모든 형태를 지금 규칙으로 처음부터 다시 쟀다. ${top.size}명·${R.length}형태, ${d.conditions.battles.toLocaleString()}판. 조건: Lv.30·보물 완성·수입 MAX·중립 기준덱·콤보 제외·11맵·시드 3개·auto/smart2 중 유리한 쪽.
12월 21일에 열파·파동·저주·정지·느리게·메탈 킬러 등이 원작 규칙으로 바뀌어 9.2 표와 10.0 증보는 더 이상 맞지 않는다. 점수는 이 표 안에서만 비교한다.

## 희귀도별 순위 (캐릭터마다 가장 높은 형태 하나)
`;
for(const g of ['uber','sr','ex','rare','basic']){const l=[...top.values()].filter(r=>r.grade===g);m+=`\n### ${G[g]} ${l.length}명\n\n|순서|형태|티어|통합 순위|승리|\n|---:|---|---|---:|---:|\n`;l.forEach((r,i)=>m+=`|${i+1}|${r.name}|${r.tier}|${r.rank}|${r.wins}/33|\n`);}
m+=`\n## 전체 ${R.length}형태\n\n악마 순위는 점수에 넣지 않은 참고값이다. 9.2 순위는 옛 규칙, 395형태 기준.\n\n|순위|티어|형태|희귀도|점수|승리|악마 순위|9.2 순위|\n|---:|---|---|---|---:|---:|---:|---:|\n`;
for(const r of R)m+=`|${r.rank}|${r.tier}|${r.name}|${G[r.grade]}|${r.score.toFixed(4)}|${r.wins}/33|${r.akuRank}|${old.get(r.key)?.rank??'—'}|\n`;
m+='\n## 맵별 백분위\n\n|형태|'+M.map(k=>N[k]||k).join('|')+'|\n|---|'+M.map(()=>'---:').join('|')+'|\n';
for(const r of R)m+='|'+r.name+'|'+M.map(k=>Math.round(r.per[k]*100)).join('|')+'|\n';
m+='\n한계: 천사·메탈·좀비 맵은 규칙이 바뀐 뒤 거의 모든 형태가 져서 차이가 거의 나지 않는다(실제로 순위를 가르는 것은 나머지 8맵). 기준덱이 이미 이기는 맵에서는 빨리 끝내는 공격형이 유리하고, 버티기나 실드 깨기 같은 역할은 낮게 나온다. 콤보는 반영하지 않는다. 풀본능은 본능을 모두 산 3진이다.\n';
fs.writeFileSync(path.resolve(__dirname,'../docs/티어표/10.3-전체-티어표-2026-12-28.md'),m);
console.log('기준덱',JSON.stringify(d.baseline));
for(const g in G)console.log(G[g],[...top.values()].filter(r=>r.grade===g).slice(0,8).map(r=>r.name+' '+r.rank+' '+r.tier).join(', '));
const ch=R.filter(r=>old.has(r.key)).map(r=>[old.get(r.key).rank/o.rows.length-r.rank/R.length,r]).sort((a,b)=>b[0]-a[0]),f=([,r])=>r.name+' '+old.get(r.key).rank+'→'+r.rank;
console.log('오름',ch.slice(0,8).map(f).join(', '));console.log('내림',ch.slice(-8).reverse().map(f).join(', '));
console.log('하위',R.filter(r=>top.get(r.id)===r).slice(-8).map(r=>r.name+' '+r.rank).join(', '));
for(const k of M){const v=R.map(r=>r.per[k]);console.log(N[k],'서로 다른 값',new Set(v).size,'가장 많이 겹친 형태',Math.max(...Object.values(v.reduce((a,x)=>(a[x]=(a[x]||0)+1,a),{}))));}

const fs=require('fs'),path=require('path');
function report(){
 const {date,conditions,rows,perMap,controlCheck}=require('../docs/simulations/tier91-supplement-2026-12-15.json');
 const old=require('../docs/simulations/tier-attack-fix-2026-12-06.json').rows.slice().sort((a,b)=>b.score-a.score);
 const lines=['# 9.1 신규 아종·3진과 풀본능 비교 · '+date,'',
  'Lv.30, 보물 완성, 수입 최대, 콤보 제외. 중립 덱에 한 자리를 더해 10개 맵을 시드 3개로 시험했다. 매 조건에서 auto와 smart2 중 좋은 결과를 채택했다. 기준 덱 포함 총 '+conditions.battles+'판이다.','',
  '강화 전은 일반 2진, 본능을 평가할 때는 미구매 3진이다. 양쪽 모두 이번 버전으로 다시 쟀다. [기존 360형태](공속-수정후-전체-티어표-2026-12-06.md)의 맵별 백분위를 기준으로 평균 점수가 가장 가까운 형태의 티어를 붙였다. 전원 재순위는 하지 않았다.','',
  '|형태|티어 변화|점수 변화|승리 변화 (30판)|','|---|---|---|---|'];
 const maps=[...new Set(perMap.map(p=>p.map))];
 for(const r of rows){
  const prev=perMap.filter(p=>p.control&&p.id===r.id);
  if(!prev.length){lines.push("|"+r.name+"|**"+r.tier+"**|"+r.score.toFixed(4)+"|"+r.wins+"|");continue}
  const score=prev.reduce((a,b)=>a+b.pct,0)/maps.length;
  const near=old.reduce((a,b)=>Math.abs(b.score-score)<Math.abs(a.score-score)?b:a);
  lines.push('|'+r.name+'|'+near.tier+' → **'+r.tier+'**|'+score.toFixed(4)+' → '+r.score.toFixed(4)+'|'+prev.reduce((a,b)=>a+b.wins,0)+' → '+r.wins+'|');
 }
 lines.push('','## 맵별 백분위 변화 (%p)','','|형태|'+maps.join('|')+'|','|---|'+maps.map(()=>'---:').join('|')+'|');
 for(const r of rows.filter(r=>r.id!=="strollerlime"))lines.push('|'+r.name+'|'+maps.map(m=>{
  const pair=perMap.filter(p=>p.id===r.id&&p.map===m);
  const delta=Math.round(100*(pair.find(p=>!p.control).pct-pair.find(p=>p.control).pct));
  return delta>0?'+'+delta:delta;
 }).join('|')+'|');
 lines.push('','승리 시간이 짧아져도 점수가 오른다. 양쪽 모두 패배하면 동점으로 처리한다.','',
  '이전 기록과 대조한 항목 중 '+controlCheck.same+'건이 일치했고 '+controlCheck.diff.length+'건이 달랐다. 차이가 난 맵과 형태는 '+([...new Set(controlCheck.diff.map(s=>s.split(" ").slice(0,2).join(" ")))].join(', ')||'없음')+'. 바이올은 이번 버전부터 고대종 느리게에 본능이 필요하다.','',
  '[전투별 기록](../simulations/tier91-supplement-'+date+'.json)','');
 fs.writeFileSync(path.resolve(__dirname,'../docs/티어표/9.1-신규-반영-티어표-'+date+'.md'),lines.join('\n'));
}
module.exports=report;
if(require.main===module)report();

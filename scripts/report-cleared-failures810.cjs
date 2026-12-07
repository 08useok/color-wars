const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs');
const base='docs/simulations/',read=name=>JSON.parse(fs.readFileSync(base+name)),original=read('fixed-four810-2026-12-06.json'),remaining=read('remaining-gimmicks810-2026-12-06.json'),cubism=read('cubism-oneshot-2026-12-06.json'),gimmicks=read('stage-gimmicks810-2026-12-06.json'),e=make();
const groups=new Map();
function add(row,source,i=row.i,crown=row.crown){
 const key=i+':'+crown,policy=row.policy||'smart2',group=JSON.stringify([key,row.deck,policy,row.cannon||'none']);
 if(!groups.has(group))groups.set(group,{key,i,crown,deck:row.deck,policy,source,rows:[]});groups.get(group).rows.push(row);
}
for(const row of remaining.rows)add(row,'remaining-gimmicks810-2026-12-06.json',row.i??805,row.crown??1);
for(const row of cubism.rows)add(row,'cubism-oneshot-2026-12-06.json',703);
for(const row of gimmicks.rows)add(row,'stage-gimmicks810-2026-12-06.json',row.stage==='monk'?705:858);
const candidates=[...groups.values()].filter(g=>[1,2,3].every(seed=>g.rows.some(r=>r.seed===seed&&r.win)));
const failures=original.conditions.filter(r=>!r.win),verified=failures.map(f=>{
 const winner=candidates.filter(g=>g.key===f.key).sort((a,b)=>Number(!['auto','smart2'].includes(a.policy))-Number(!['auto','smart2'].includes(b.policy))||a.deck.length-b.deck.length)[0];
 assert(winner,'No three-seed solution for '+f.key);
 const rows=[1,2,3].map(seed=>winner.rows.find(r=>r.seed===seed&&r.win));
 assert(rows.every(r=>r.allyHp>0&&r.enemyHp===0));
 if(f.crown===4)assert(winner.deck.every(id=>['ex','rare'].includes(e.gradeOf(id))),'Four-star legality '+f.key);
 return{key:f.key,i:f.i,name:e.stageList[f.i].name,crown:f.crown,policy:winner.policy,manual:!['auto','smart2'].includes(winner.policy),deck:winner.deck,names:winner.deck.map(id=>e.names[id]),seeds:[1,2,3],seconds:rows.map(r=>r.seconds),source:winner.source};
});
assert.equal(verified.length,47);assert.equal(new Set(verified.map(r=>r.i)).size,20);
const output={date:'2026-12-06',scope:'The 47 previously failed conditions only; stage-specific decks, automatic and manual policies; not a universal deck or full remeasurement.',maps:20,conditions:47,verified,automaticConditions:verified.filter(r=>!r.manual).length,manualConditions:verified.filter(r=>r.manual).length};
fs.writeFileSync(base+'cleared-failures810-2026-12-06.json',JSON.stringify(output,null,2));
const p='docs/기획-시험/나머지-미클리어맵-점검-2026-12-06.md';let text=fs.readFileSync(p,'utf8');const heading='## 전체 미클리어 목록 대조 완료';if(text.includes(heading))text=text.slice(0,text.indexOf(heading));
text+='\n'+heading+'\n\n기존 미클리어 20맵·47조건을 원래 실패 목록의 맵 번호·별 수와 대조했다. 모든 조건에 동일한 덱·출격 방식으로 시드 1·2·3을 각각 이긴 전투 기록이 있다. 다른 덱의 운 좋은 승리를 합친 판정이 아니다. 4성은 전원 EX·레어인지 다시 확인했다.\n\n';
text+=`자동 출격 공략 ${output.automaticConditions}조건, 수동 출격 공략 ${output.manualConditions}조건이다. 전체 스테이지 재측정이나 하나의 덱으로 전맵 자동 클리어한 결과는 아니다.\n\n| 맵 | 별 | 공략 | 기록 |\n|---|---:|---|---|\n`;
for(const row of verified.sort((a,b)=>a.i-b.i||a.crown-b.crown))text+=`| ${row.name} | ${row.crown} | ${row.manual?'수동 '+row.policy:row.policy} | 3/3승 · ${Math.min(...row.seconds).toFixed(2)}~${Math.max(...row.seconds).toFixed(2)}초 |\n`;
text+='\n전체 편성과 개별 시드 기록: `docs/simulations/cleared-failures810-2026-12-06.json`. 검증 명령: `node scripts/report-cleared-failures810.cjs`. 게임 능력치는 변경하지 않았다.\n';fs.writeFileSync(p,text);
console.log(`PASS: all ${output.maps} maps / ${output.conditions} old failure conditions covered; ${output.automaticConditions} automatic, ${output.manualConditions} manual; every solution wins seeds 1/2/3 and all four-star decks are legal.`);

// 레전드(옛 0~48장)와 신레전드 1~43장: "성 체력 N% 이하에서 등장" 규칙에 지연이 없어야 한다.
// 옛 battlecats-db 자료에는 없는 지연이 붙어 있었다. 2027-01-01에 지금 사이트·위키와 대조해 모두 0초임을 확인했다.
// (원작에도 47장 등 신레전드 45장 이후에는 진짜 지연이 있으므로 여기서 보지 않는다.)
// 사용: node scripts/test-legend-first-delay.cjs
const assert=require('assert/strict'),fs=require('fs'),path=require('path');process.chdir(path.resolve(__dirname,'..'));
const e=require('./full-harness.cjs')({extraSetup:'globalThis.__l={legendIdx,SP:STAGE_SPAWNS,bases:data.bases,setStage:i=>selectedStage=i};'}),L=globalThis.__l;
let rules=0,maps=0;for(let k=0;k<578;k++){const i=L.legendIdx(k);if(i<0)continue;const l=(L.SP[i]||[]).filter(r=>r.at.hp!==undefined);if(l.length)maps++;for(const r of l){rules++;assert(!r.firstDelay,`레전드 ${k} ${e.stageList[i].name} ${r.type} 지연 ${r.firstDelay}`);}}
assert(rules>1500&&maps>300,rules+' '+maps);
for(const c of JSON.parse(fs.readFileSync('reference-sheets/legend-db/legend-db.json','utf8')))for(const r of c.enemies)assert(parseInt(r[5])===100||Number(r[6]||0)===0,c.sub+'-'+c.stage);
// 실제 전투: 33장 5번 '우주 개발국'은 전에 133초 늦던 적이 있었다. 조건이 되면 바로 나온다.
{const i=e.stageList.findIndex(s=>s.name==='우주 개발국');L.setStage(i);e.reset();const g=e.getGame();g.running=true;g.tutorial=6;const hp=g.spawnRules.filter(r=>r.at.hp!==undefined);assert(hp.length>0);
 const run=()=>{for(let t=0;t<30;t++){e.update(1/30);g.units.length=0;L.bases.ally.hp=L.bases.ally.max;}};
 run();assert(hp.every(r=>!r.triggered));L.bases.enemy.hp=L.bases.enemy.max*(Math.min(...hp.map(r=>r.at.hp))-1)/100;run();assert(hp.every(r=>r.spawned>=1),'바로 등장');}
console.log(`PASS: 레전드 ${maps}맵의 성 체력 규칙 ${rules}개 모두 지연 없음, 33-5 전투에서 바로 등장`);process.exit(0);

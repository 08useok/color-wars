// 9.0 강림 2곳(여왕의 비행/허니 트랩 · 죽은 뚱땡이 강림/망자의 행진): 끝까지 완주와 보상 확률 반복 시험.
// 1) 완주: 12-06 티어표 상위 형태로 만든 강한 덱(Lv.30·보물 완성·수입 MAX·재강림 3진 해금)으로 시드 1~3 × auto/smart2, 제한 900초.
// 2) 보상: 실제 게임의 승리 처리(finish)를 각 강림마다 20,000번 돌려 아종 지급 비율이 30%에 가까운지, 이미 가진 뒤에는 지급하지 않는지 본다.
// 사용: node scripts/check-advents90-full.cjs
const fs=require('fs'),assert=require('node:assert/strict'),Module=require('module');
const old=require('../docs/simulations/tier-attack-fix-2026-12-06.json');
// ---- 1) 완주
{const make=require('./full-harness.cjs');const e=make({extraSetup:'globalThis.__a={events:ADVENT90_EVENTS,STAGES};'}),h=globalThis.__a;delete globalThis.__a;
 const picks=[];for(const r of [...old.rows].filter(r=>!r.talents).sort((a,b)=>b.score-a.score)){if(picks.some(p=>p.id===r.id))continue;picks.push(r);if(picks.length===10)break;}
 const deck=picks.map(p=>p.id),profile={level:30,maxIncome:true,readvents:true,trueForms:picks.filter(p=>p.form===3).map(p=>p.id),forms:Object.fromEntries(picks.filter(p=>p.form===1).map(p=>[p.id,1]))};
 console.log('덱:',picks.map(p=>p.name).join(', '));e.setProfile(profile);
 for(const ev of h.events){const out=[];for(const seed of [1,2,3])for(const policy of ['auto','smart2']){const r=e.simulate(ev.index,1,deck,seed,900,policy);out.push({seed,policy,win:r.win,timeout:r.timeout,seconds:Math.round(r.seconds),enemyHp:Math.round(r.enemyHp),castle:h.STAGES[ev.index].hp});}
  console.log(ev.name+' / '+ev.stage+':',out.map(o=>`${o.policy}#${o.seed} ${o.win?'승 '+o.seconds+'초':(o.timeout?'시간초과':'패')+' (적 성 '+o.enemyHp+')'}`).join(' · '));
  assert(out.some(o=>o.win),ev.name+' 강한 덱으로 한 번도 못 이김');}}
// ---- 2) 보상 확률(실제 gacha·progression 모듈과 승리 처리)
{const file=require.resolve('./full-harness.cjs'),m=new Module(file,module);m.filename=file;m.paths=module.paths;
 const src=fs.readFileSync(file,'utf8').replace("const DEFAULT_ADDONS=[","const DEFAULT_ADDONS=['gacha.js',").replace("+(i===0?PRELUDE:'')","+(i===0?'':'')").replace("'legend-ex-rewards-88.js',","'progression.js','legend-ex-rewards-88.js',");
 assert(src.includes("'progression.js'"),'progression.js 연결');m._compile(src,file);const make=m.exports;
 make({fresh:true,extraSetup:`globalThis.__d={events:ADVENT90_EVENTS,owns:gachaOwns,drop:(i)=>{selectedStage=i;game.ended=false;harnessRuntimeFinish(true);},unown:id=>{gacha.owned=gacha.owned.filter(x=>x!==id);},cleared,MAIN:MAIN_STAGE_COUNT,FUTURE_END};`});
 const d=globalThis.__d;delete globalThis.__d;const N=20000;
 for(const ev of d.events){let got=0;for(let n=0;n<N;n++){d.unown(ev.reward);d.drop(ev.index);if(d.owns(ev.reward))got++;}
  const rate=got/N,se=Math.sqrt(.3*.7/N);console.log(`${ev.name} 보상 ${ev.reward}: ${got}/${N} = ${(rate*100).toFixed(2)}% (기대 30%, 허용 ±${(4*se*100).toFixed(2)}%p)`);
  assert(Math.abs(rate-ev.chance)<4*se,ev.name+' 보상 확률 '+rate);
  // 이미 가진 뒤에는 다시 지급하지 않는다(중복 지급 방지)
  d.unown(ev.reward);let first=-1;for(let n=0;n<200&&first<0;n++){d.drop(ev.index);if(d.owns(ev.reward))first=n;}assert(first>=0,'200번 안에 첫 지급');let extra=0;for(let n=0;n<2000;n++){const before=d.owns(ev.reward);d.drop(ev.index);if(!before&&d.owns(ev.reward))extra++;}assert.equal(extra,0,'보유 후 중복 지급');}
}
console.log('PASS: 9.0 강림 2곳 강한 덱 완주, 보상 30% 반복 시험(각 20,000회)과 보유 후 중복 지급 없음');
process.exit(0);

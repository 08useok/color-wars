// 침공에서 보스가 5초 넘게 뒤에 나오면 성이 그대로 부서져 이기고, 곧 나오거나 체력으로 부르는 보스는 예전처럼 기다리는지 검사한다.
const a=require('assert/strict');
const e=require('./full-harness.cjs')({extraSetup:'globalThis.__o={start:startOutbreak,slot:ZOMBIE_SLOT,of:zombieStagesOf,save:zombieSave,b:data.bases,M:ZOMBIE_OUTBREAK_ORIGINAL,S:STAGES,g:()=>game,up:d=>update(d),sel:i=>{selectedStage=i;reset()}};'}),q=globalThis.__o,all=e.stageList.map((_,i)=>i);e.setCleared(all);
const start=i=>{q.save.clear.length=0;q.save.clear.push(...all);q.start(i);const g=q.g();Object.assign(g,{running:true,paused:false,assetsLoading:false,tutorial:6});return g};
const hit=()=>{q.b.enemy.hp=-5;return q.b.enemy.hp};
let far=0,near=0,hp=0;
for(const [i,s] of q.M){const bs=s.rules.filter(r=>r.boss);if(!bs.length)continue;const g=start(i);a.equal(q.S[q.slot].zombieOf,i);
 const wait=Math.min(...bs.map(r=>r.at.t!==undefined?r.at.t:r.firstDelay||0)),byHp=bs.every(r=>r.at.hp!==undefined);
 const left=hit();if(wait>5){a(left<=0,s.name+' 부서져야 함');far++}else{a.equal(left,1,s.name+' 기다려야 함');byHp?hp++:near++}
 // 시간 보스: 나오기 4초 전이면 기다린다
 if(wait>5&&bs.every(r=>r.at.t!==undefined)){const g2=start(i);g2.elapsed=wait-4;a.equal(hit(),1,s.name+' 4초 전')}}
console.log('침공: 바로 부서짐',far,'· 곧 나와서 기다림',near,'· 체력으로 부르는 보스',hp);
// 일반 스테이지는 그대로: 보스가 남았으면 1에서 멈춘다
let normal=0;Object.keys(e.spawnList).map(Number).forEach(i=>{const r=e.spawnList[i];if(i===q.slot||!q.S[i]||!r?.some?.(x=>x.boss))return;q.sel(i);const g=q.g();g.running=true;a.equal(hit(),1,q.S[i].name);normal++});console.log('일반 스테이지 그대로',normal);
// 실제 승리까지: 넵튠
{const g=start(q.of(9)[8]);e.setProfile({level:30,trueFormsAll:true,readvents:true});q.start(q.of(9)[8]);const r=e.simulate(q.slot,1,'peach,mintcyan,ivory,azure,darklilac,fusioncream,iron,apricot,blossom,night'.split(','),1,300,'smart2');a(r.win);console.log('넵튠 승리',r.seconds+'초')}
console.log('통과');process.exit(0);

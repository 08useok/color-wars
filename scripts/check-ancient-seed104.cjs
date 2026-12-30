// 10.4 고대 개다래 씨앗: 확정 1개, 재클리어 30%, 소급, 저장·손상 저장, 바닐라·에메랄드·앰버 비용, 기존 진화 불변.
const a=require('assert/strict'),make=require('./full-harness.cjs'),F='ancient-seed-104.js',KEY='red-battle-ancient-seed-v1';
const X=`globalThis.__t={A:typeof ancientSeed!=='undefined'?ancientSeed:null,F:ancientFruit,S:ANCIENT_FRUIT_STAGES,SC:typeof ANCIENT_SEED_COST!=='undefined'?ANCIENT_SEED_COST:null,FC:ANCIENT_FRUIT_COST,clear:k=>ancientSeedClear(k),rec:()=>recoverAncientSeed(),P:legendProgress,cost:costText,sum:catfruitSummary,can:t=>canTrueForm(t),evo:t=>evolveTrueForm(t),cat:catfruit,tr:training,C:cleared,tf:trueForms,N:NEW_ATLASES,ALL:ALLIES,own:t=>allyUnlocked(t),read:k=>localStorage.getItem(k),rnd:f=>Math.random=f,desc:k=>STAGES[legendIdx(k)].desc};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!==F&&f!=='legend-rewards-108.js'),extraSetup:X}),o=globalThis.__t,maps=JSON.stringify(old.stageList.map(({desc,...s})=>s)),cost=o.ALL.map(t=>o.cost(t));
const e=make({extraSetup:X}),h=globalThis.__t;
a.equal(JSON.stringify(e.stageList.map(({desc,...s})=>s)),maps,'맵 불변(설명 제외)');h.ALL.forEach((t,i)=>a.equal(h.cost(t),cost[i],'기존 비용 '+t));
a(h.S.every(k=>/고대 씨앗/.test(h.desc(k))));a(!/고대 씨앗/.test(h.desc(323)));
const [x,y]=h.S;h.rnd(()=>.99);for(const c of [1,2,3,4])h.P[c]=(h.P[c]||[]).filter(k=>!h.S.includes(k));h.A.n=0;h.A.got.length=0;
a.equal(h.clear(x+1),0,'마지막 맵이 아니면 없음');h.P[1].push(x);a.equal(h.clear(x),1,'첫 클리어 확정');a.equal(h.clear(x),0);
h.rnd(()=>.2999);a.equal(h.clear(x),1);h.rnd(()=>.3);a.equal(h.clear(x),0);a.equal(h.A.n,2);
h.P[3].push(y);a.equal(h.rec(),1,'소급');a.equal(h.rec(),0);a.deepEqual(JSON.parse(h.read(KEY)),{n:3,got:[x,y]});a(h.sum().endsWith('🌰3'));
for(let i=0;i<e.stageList.length;i++)if(!h.C.includes(i))h.C.push(i);h.tr.xp=1e8;h.cat.epic=99;for(const c in h.cat.fruit){h.cat.fruit[c]=99;h.cat.seed[c]=99;}
let n=0;for(const id of ['vanilla','emerald','amber']){
 h.N[id]={...h.N[id],true:h.N.banana.true};h.tr.levels[id]=30;
 a(h.cost(id).endsWith('🏺고대 3 · 🌰고대 씨앗 5'),h.cost(id));a(/열매 5 · 씨앗 8 .*에픽 2/.test(h.cost(id).replace('✨에픽 개다래','✨에픽')),h.cost(id));
 if(!h.own(id))h.tr.owned?.push?.(id);if(!h.own(id))continue;n++;
 h.F.n=9;h.A.n=4;const before=JSON.stringify([h.cat,h.tr.xp]);a(!h.can(id));a(!h.evo(id));a.equal(JSON.stringify([h.cat,h.tr.xp]),before,'부족하면 재료를 쓰지 않음');
 h.A.n=5;h.F.n=2;a(!h.can(id),'열매 부족');h.F.n=4;if(h.can(id)){a(h.evo(id));a.equal(h.A.n,0);a.equal(h.F.n,1);a.equal(JSON.parse(h.read(KEY)).n,0);console.log(id,'진화 비용 확인');}else console.log(id,'아직 3진 등록 전이라 진화 불가');}
// 이미 3진이 있는 바나나에 같은 비용을 걸어 실제 차감을 확인한다.
{const id='banana';h.SC[id]=5;h.FC[id]=3;h.tr.levels[id]=30;a(h.own(id));a(!h.tf.includes(id));h.F.n=4;h.A.n=4;a(!h.evo(id));a.equal(h.F.n,4);h.A.n=6;h.F.n=2;a(!h.evo(id));a.equal(h.A.n,6);h.F.n=4;a(h.evo(id));a.equal(h.A.n,1);a.equal(h.F.n,1);a.equal(JSON.parse(h.read(KEY)).n,1);a(!h.evo(id));a.equal(h.A.n,1);}
for(const [raw,want]of [['{"n":4,"got":[]}',4],['{"n":-2,"got":"x"}',0],['망가짐',0],['null',0]]){make({savedStorage:{[KEY]:raw},extraSetup:X});const t=globalThis.__t;a.equal(t.A.n-t.A.got.length,want,raw);}
console.log('통과 · 보유 판정',n);process.exit(0);
